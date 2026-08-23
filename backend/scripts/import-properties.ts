/**
 * Property Excel import script — upserts by uniqueId.
 * Usage: npm run import:properties -- --file=./data/sample-properties.xlsx
 */
import 'dotenv/config';
import * as fs from 'fs';
import * as path from 'path';
import * as XLSX from 'xlsx';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const COLUMN_MAP: Record<string, string> = {
  'Unique ID': 'uniqueId',
  UID: 'uid',
  Ward: 'ward',
  Property: 'propertyCategory',
  'Property SubCategory': 'propertySubCategory',
  'Property Name': 'propertyName',
  'PROPERTY type': 'propertyType',
  'Construction Type': 'constructionType',
  'Addressing Person Name': 'addressingPersonName',
  'Addressing Person Mobile': 'addressingPersonMobile',
  'Owner Name': 'ownerName',
  'Owner Mobile': 'ownerMobile',
  "Owner Father's Name": 'ownerFatherName',
  'Owner Year of Birth': 'ownerYearOfBirth',
  'Owner Literacy Level': 'ownerLiteracyLevel',
  'Owner Religion': 'ownerReligion',
  'Owner Cast': 'ownerCaste',
  'No. of Males': 'noOfMales',
  'No. of Females': 'noOfFemales',
  'Property Address': 'propertyAddress',
  'Year of Construction': 'yearOfConstructionRange',
  'Year of Construction(Exact)': 'yearOfConstructionExact',
  'AREA (sq ft)': 'areaSqft',
  'No. of Rooms': 'noOfRooms',
  'No. of stories': 'noOfStories',
  'No. of basement Stories': 'noOfBasementStories',
  'Floor No.': 'floorNo',
  'Utility of Residence': 'utilityOfProperty',
  'Solar Energy': 'solarEnergy',
  'Is Electricity Registered': 'isElectricityRegistered',
  'Electricity ID': 'electricityId',
  'Water Source': 'waterSource',
  'Toilet Type': 'toiletType',
  'Is Harvesting': 'isRainwaterHarvesting',
  'Waste Collection': 'wasteCollection',
  'Road In Front': 'roadWidthCategory',
  'Road Type In Front': 'roadType',
  'Any other UID been generated': 'anyOtherUidGenerated',
  'Other UID': 'otherUid',
  'Is Slum': 'isSlum',
  Longitude: 'longitude',
  Latitude: 'latitude',
  'Total construction area in sq ft (including basement)': 'totalConstructionAreaSqft',
  '80% of total construction area in sq ft': 'area80PctSqft',
  'Open AREA (sq ft)': 'openAreaSqft',
  'AREA ACCOUNTED Monthly': 'areaAccountedMonthly',
  'Annual Rent Valuation (ARV)': 'arv',
  Discount: 'discount',
  'House Tax (Rs.)': 'houseTaxRs',
  'Water Tax (Rs.)': 'waterTaxRs',
};

function parseBool(val: unknown): boolean | null {
  if (val === null || val === undefined || val === '') return null;
  const s = String(val).trim().toLowerCase();
  if (s === 'yes' || s === 'true' || s === '1') return true;
  if (s === 'no' || s === 'false' || s === '0') return false;
  return null;
}

function parseNum(val: unknown): number | null {
  if (val === null || val === undefined || val === '') return null;
  const n = Number(val);
  return isNaN(n) ? null : n;
}

function parseIntVal(val: unknown): number | null {
  const n = parseNum(val);
  return n !== null ? Math.round(n) : null;
}

function mapRow(row: Record<string, unknown>) {
  const mapped: Record<string, unknown> = {};
  for (const [excelCol, field] of Object.entries(COLUMN_MAP)) {
    mapped[field] = row[excelCol] ?? null;
  }

  mapped.uid = parseIntVal(mapped.uid);
  mapped.longitude = parseNum(mapped.longitude);
  mapped.latitude = parseNum(mapped.latitude);
  mapped.ownerYearOfBirth = parseIntVal(mapped.ownerYearOfBirth);
  mapped.yearOfConstructionExact = parseIntVal(mapped.yearOfConstructionExact);
  mapped.noOfMales = parseIntVal(mapped.noOfMales);
  mapped.noOfFemales = parseIntVal(mapped.noOfFemales);
  mapped.noOfRooms = parseIntVal(mapped.noOfRooms);
  mapped.noOfStories = parseIntVal(mapped.noOfStories);
  mapped.noOfBasementStories = parseIntVal(mapped.noOfBasementStories);
  mapped.floorNo = parseIntVal(mapped.floorNo);
  mapped.areaSqft = parseNum(mapped.areaSqft);
  mapped.totalConstructionAreaSqft = parseNum(mapped.totalConstructionAreaSqft);
  mapped.area80PctSqft = parseNum(mapped.area80PctSqft);
  mapped.openAreaSqft = parseNum(mapped.openAreaSqft);
  mapped.areaAccountedMonthly = parseNum(mapped.areaAccountedMonthly);
  mapped.arv = parseNum(mapped.arv);
  mapped.discount = parseNum(mapped.discount);
  mapped.houseTaxRs = parseNum(mapped.houseTaxRs);
  mapped.waterTaxRs = parseNum(mapped.waterTaxRs);
  mapped.solarEnergy = parseBool(mapped.solarEnergy);
  mapped.isElectricityRegistered = parseBool(mapped.isElectricityRegistered);
  mapped.isRainwaterHarvesting = parseBool(mapped.isRainwaterHarvesting);
  mapped.anyOtherUidGenerated = parseBool(mapped.anyOtherUidGenerated);
  mapped.isSlum = parseBool(mapped.isSlum);

  return mapped;
}

async function main() {
  const args = process.argv.slice(2);
  const fileArg = args.find((a) => a.startsWith('--file='));
  const filePath = fileArg
    ? fileArg.split('=')[1]
    : process.env.DATA_SOURCE_PATH || './data/sample-properties.xlsx';

  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) {
    console.error(`File not found: ${resolved}`);
    process.exit(1);
  }

  console.log(`Importing from: ${resolved}`);
  const wb = XLSX.readFile(resolved);
  const sheet = wb.Sheets[wb.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);

  let inserted = 0;
  let updated = 0;
  let skipped = 0;
  const skipReasons: string[] = [];

  for (const row of rows) {
    const data = mapRow(row);

    if (!data.uniqueId) {
      skipped++;
      skipReasons.push('Missing uniqueId');
      continue;
    }
    if (data.longitude === null || data.latitude === null) {
      skipped++;
      skipReasons.push(`${data.uniqueId}: missing lat/long`);
      continue;
    }
    if (!data.uid || !data.ward || !data.propertyCategory) {
      skipped++;
      skipReasons.push(`${data.uniqueId}: missing required fields`);
      continue;
    }

    const existing = await prisma.property.findUnique({
      where: { uniqueId: data.uniqueId as string },
    });

    const propertyData = {
      uniqueId: data.uniqueId as string,
      uid: data.uid as number,
      ward: data.ward as string,
      propertyCategory: data.propertyCategory as string,
      propertySubCategory: data.propertySubCategory as string | null,
      propertyName: data.propertyName as string | null,
      propertyType: data.propertyType as string | null,
      constructionType: data.constructionType as string | null,
      addressingPersonName: data.addressingPersonName as string | null,
      addressingPersonMobile: data.addressingPersonMobile as string | null,
      ownerName: data.ownerName as string | null,
      ownerMobile: data.ownerMobile as string | null,
      ownerFatherName: data.ownerFatherName as string | null,
      ownerYearOfBirth: data.ownerYearOfBirth as number | null,
      ownerLiteracyLevel: data.ownerLiteracyLevel as string | null,
      ownerReligion: data.ownerReligion as string | null,
      ownerCaste: data.ownerCaste as string | null,
      noOfMales: data.noOfMales as number | null,
      noOfFemales: data.noOfFemales as number | null,
      propertyAddress: data.propertyAddress as string | null,
      yearOfConstructionRange: data.yearOfConstructionRange as string | null,
      yearOfConstructionExact: data.yearOfConstructionExact as number | null,
      areaSqft: data.areaSqft as number | null,
      noOfRooms: data.noOfRooms as number | null,
      noOfStories: data.noOfStories as number | null,
      noOfBasementStories: data.noOfBasementStories as number | null,
      floorNo: data.floorNo as number | null,
      utilityOfProperty: data.utilityOfProperty as string | null,
      solarEnergy: data.solarEnergy as boolean | null,
      isElectricityRegistered: data.isElectricityRegistered as boolean | null,
      electricityId: data.electricityId as string | null,
      waterSource: data.waterSource as string | null,
      toiletType: data.toiletType as string | null,
      isRainwaterHarvesting: data.isRainwaterHarvesting as boolean | null,
      wasteCollection: data.wasteCollection as string | null,
      roadWidthCategory: data.roadWidthCategory as string | null,
      roadType: data.roadType as string | null,
      anyOtherUidGenerated: data.anyOtherUidGenerated as boolean | null,
      otherUid: data.otherUid as string | null,
      isSlum: data.isSlum as boolean | null,
      longitude: data.longitude as number,
      latitude: data.latitude as number,
      totalConstructionAreaSqft: data.totalConstructionAreaSqft as number | null,
      area80PctSqft: data.area80PctSqft as number | null,
      openAreaSqft: data.openAreaSqft as number | null,
      areaAccountedMonthly: data.areaAccountedMonthly as number | null,
      arv: data.arv as number | null,
      discount: data.discount as number | null,
      houseTaxRs: data.houseTaxRs as number | null,
      waterTaxRs: data.waterTaxRs as number | null,
    };

    if (existing) {
      await prisma.property.update({ where: { uniqueId: data.uniqueId as string }, data: propertyData });
      updated++;
    } else {
      await prisma.property.create({ data: propertyData });
      inserted++;
    }
  }

  console.log('\n--- Import Summary ---');
  console.log(`Rows processed: ${rows.length}`);
  console.log(`Inserted: ${inserted}`);
  console.log(`Updated: ${updated}`);
  console.log(`Skipped: ${skipped}`);
  if (skipReasons.length) {
    console.log('Skip reasons (first 10):');
    skipReasons.slice(0, 10).forEach((r) => console.log(`  - ${r}`));
  }

  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
