import prisma from '../lib/prisma';
import { Property } from '@prisma/client';

/**
 * Tax calculation service.
 * Currently uses pre-computed houseTaxRs/waterTaxRs from Excel import.
 * Formula can be swapped in later when client requests automated assessment.
 */
export class TaxCalculationService {
  getHouseTax(property: Property): number {
    return property.houseTaxRs ?? 0;
  }

  getWaterTax(property: Property): number {
    return property.waterTaxRs ?? 0;
  }

  getTotalTax(property: Property): number {
    return this.getHouseTax(property) + this.getWaterTax(property);
  }

  async getPaidAmount(propertyUid: number): Promise<number> {
    const payments = await prisma.payment.aggregate({
      where: { propertyUid, status: 'SUCCESS' },
      _sum: { amount: true },
    });
    return payments._sum.amount ?? 0;
  }

  async getDueAmount(property: Property): Promise<number> {
    const totalTax = this.getTotalTax(property);
    const paid = await this.getPaidAmount(property.uid);
    return Math.max(0, totalTax - paid);
  }

  async getSummary() {
    const [propertyCount, totalHouseTax, totalWaterTax, payments, mutations, grievances] =
      await Promise.all([
        prisma.property.count(),
        prisma.property.aggregate({ _sum: { houseTaxRs: true } }),
        prisma.property.aggregate({ _sum: { waterTaxRs: true } }),
        prisma.payment.aggregate({
          where: { status: 'SUCCESS' },
          _sum: { amount: true },
          _count: true,
        }),
        prisma.mutationRequest.count({ where: { status: { not: 'APPROVED' } } }),
        prisma.grievance.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
      ]);

    const totalTax =
      (totalHouseTax._sum.houseTaxRs ?? 0) + (totalWaterTax._sum.waterTaxRs ?? 0);
    const totalCollected = payments._sum.amount ?? 0;

    return {
      propertyCount,
      totalHouseTax: totalHouseTax._sum.houseTaxRs ?? 0,
      totalWaterTax: totalWaterTax._sum.waterTaxRs ?? 0,
      totalTax,
      totalCollected,
      pendingDues: Math.max(0, totalTax - totalCollected),
      paymentCount: payments._count,
      pendingMutations: mutations,
      openGrievances: grievances,
    };
  }

  async getDefaulters(page = 1, limit = 50) {
    const properties = await prisma.property.findMany({
      where: {
        OR: [{ houseTaxRs: { gt: 0 } }, { waterTaxRs: { gt: 0 } }],
      },
      orderBy: { houseTaxRs: 'desc' },
    });

    const withDues = await Promise.all(
      properties.map(async (p) => ({
        ...p,
        dueAmount: await this.getDueAmount(p),
      }))
    );

    const defaulters = withDues.filter((p) => p.dueAmount > 0);
    const start = (page - 1) * limit;

    return {
      data: defaulters.slice(start, start + limit),
      total: defaulters.length,
      page,
      limit,
      totalPages: Math.ceil(defaulters.length / limit),
    };
  }

  async getRevenueByMonth() {
    const payments = await prisma.payment.findMany({
      where: { status: 'SUCCESS', paidAt: { not: null } },
      select: { amount: true, paidAt: true },
    });

    const byMonth: Record<string, number> = {};
    for (const p of payments) {
      if (!p.paidAt) continue;
      const key = `${p.paidAt.getFullYear()}-${String(p.paidAt.getMonth() + 1).padStart(2, '0')}`;
      byMonth[key] = (byMonth[key] ?? 0) + p.amount;
    }

    return Object.entries(byMonth)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, amount]) => ({ month, amount }));
  }

  async getCollectionByWard() {
    const wards = await prisma.property.groupBy({
      by: ['ward'],
      _sum: { houseTaxRs: true, waterTaxRs: true },
      _count: true,
    });

    return wards.map((w) => ({
      ward: w.ward,
      count: w._count,
      totalTax: (w._sum.houseTaxRs ?? 0) + (w._sum.waterTaxRs ?? 0),
    }));
  }
}

export const taxService = new TaxCalculationService();
