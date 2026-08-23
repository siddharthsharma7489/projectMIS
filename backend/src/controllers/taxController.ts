import { Response } from 'express';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';
import { taxService } from '../services/taxCalculation';
import { waterBillingService } from '../services/waterBilling';

export async function getTaxSummary(_req: AuthRequest, res: Response) {
  const [summary, revenueByMonth, collectionByWard] = await Promise.all([
    taxService.getSummary(),
    taxService.getRevenueByMonth(),
    taxService.getCollectionByWard(),
  ]);
  res.json({ ...summary, revenueByMonth, collectionByWard });
}

export async function getDefaulters(req: AuthRequest, res: Response) {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 50;
  const result = await taxService.getDefaulters(page, limit);
  res.json(result);
}

export async function getWaterSummary(_req: AuthRequest, res: Response) {
  const summary = await waterBillingService.getSummary();
  res.json(summary);
}
