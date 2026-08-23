import { Response } from 'express';
import * as XLSX from 'xlsx';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/auth';

export async function exportReport(req: AuthRequest, res: Response) {
  const type = (req.query.type as string) || 'csv';
  const ward = req.query.ward as string;

  const where = ward ? { ward } : {};
  const properties = await prisma.property.findMany({
    where,
    orderBy: { uid: 'asc' },
  });

  const rows = properties.map((p) => ({
    UID: p.uid,
    'Unique ID': p.uniqueId,
    Ward: p.ward,
    Category: p.propertyCategory,
    'Owner Name': p.ownerName,
    Address: p.propertyAddress,
    'House Tax (Rs.)': p.houseTaxRs,
    'Water Tax (Rs.)': p.waterTaxRs,
    'Total Tax': (p.houseTaxRs ?? 0) + (p.waterTaxRs ?? 0),
  }));

  if (type === 'xlsx') {
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Properties');
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=property-report.xlsx');
    return res.send(buffer);
  }

  const ws = XLSX.utils.json_to_sheet(rows);
  const csv = XLSX.utils.sheet_to_csv(ws);
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=property-report.csv');
  res.send(csv);
}
