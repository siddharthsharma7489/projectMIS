# Excel Column Mapping — Property Import

Source file: `NP-NB_Basti_Row-Data.xlsx` (Sheet1)

| Excel Column | Prisma Field | Type | Notes |
|---|---|---|---|
| Unique ID | uniqueId | String @id | e.g. `0951701001000001R` |
| UID | uid | Int | Sequence within ward |
| Ward | ward | String | e.g. "01 - Ambedkar Nagar" |
| Property | propertyCategory | String | Residential / Commercial / Partially Constructed Building |
| Property SubCategory | propertySubCategory | String? | |
| Property Name | propertyName | String? | |
| PROPERTY type | propertyType | String? | |
| Construction Type | constructionType | String? | Pucca/Kuccha House |
| Addressing Person Name | addressingPersonName | String? | |
| Addressing Person Mobile | addressingPersonMobile | String? | |
| Owner Name | ownerName | String? | |
| Owner Mobile | ownerMobile | String? | |
| Owner Father's Name | ownerFatherName | String? | |
| Owner Year of Birth | ownerYearOfBirth | Int? | |
| Owner Literacy Level | ownerLiteracyLevel | String? | |
| Owner Religion | ownerReligion | String? | |
| Owner Cast | ownerCaste | String? | |
| No. of Males | noOfMales | Int? | |
| No. of Females | noOfFemales | Int? | |
| Property Address | propertyAddress | String? | |
| Year of Construction | yearOfConstructionRange | String? | |
| Year of Construction(Exact) | yearOfConstructionExact | Int? | |
| AREA (sq ft) | areaSqft | Float? | |
| No. of Rooms | noOfRooms | Int? | |
| No. of stories | noOfStories | Int? | |
| No. of basement Stories | noOfBasementStories | Int? | |
| Floor No. | floorNo | Int? | |
| Utility of Residence | utilityOfProperty | String? | |
| Solar Energy | solarEnergy | Boolean? | Yes/No |
| Is Electricity Registered | isElectricityRegistered | Boolean? | |
| Electricity ID | electricityId | String? | |
| Water Source | waterSource | String? | |
| Toilet Type | toiletType | String? | |
| Is Harvesting | isRainwaterHarvesting | Boolean? | |
| Waste Collection | wasteCollection | String? | |
| Road In Front | roadWidthCategory | String? | |
| Road Type In Front | roadType | String? | |
| Any other UID been generated | anyOtherUidGenerated | Boolean? | |
| Other UID | otherUid | String? | |
| Is Slum | isSlum | Boolean? | |
| Longitude | longitude | Float | Required for GIS |
| Latitude | latitude | Float | Required for GIS |
| Total construction area... | totalConstructionAreaSqft | Float? | |
| 80% of total construction area | area80PctSqft | Float? | |
| Open AREA (sq ft) | openAreaSqft | Float? | |
| AREA ACCOUNTED Monthly | areaAccountedMonthly | Float? | |
| Annual Rent Valuation (ARV) | arv | Float? | |
| Discount | discount | Float? | |
| House Tax (Rs.) | houseTaxRs | Float? | Pre-computed annual property tax |
| Water Tax (Rs.) | waterTaxRs | Float? | Pre-computed annual water tax |

## Import Command

```bash
cd backend
npm run import:properties -- --file=./data/sample-properties.xlsx
```

Real client files should be placed in `backend/data/` (gitignored).
