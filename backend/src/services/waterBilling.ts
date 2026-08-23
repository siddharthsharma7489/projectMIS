import prisma from '../lib/prisma';
import { Property } from '@prisma/client';

export class WaterBillingService {
  getWaterTax(property: Property): number {
    return property.waterTaxRs ?? 0;
  }

  isMetered(property: Property): boolean {
    const source = (property.waterSource ?? '').toLowerCase();
    return source.includes('meter') || source.includes('piped');
  }

  async getSummary() {
    const properties = await prisma.property.findMany({
      select: { waterTaxRs: true, waterSource: true },
    });

    let metered = 0;
    let nonMetered = 0;
    let meteredTax = 0;
    let nonMeteredTax = 0;

    for (const p of properties) {
      const tax = p.waterTaxRs ?? 0;
      if (this.isMetered(p as Property)) {
        metered++;
        meteredTax += tax;
      } else {
        nonMetered++;
        nonMeteredTax += tax;
      }
    }

    return {
      totalConnections: properties.length,
      metered,
      nonMetered,
      meteredTax,
      nonMeteredTax,
      totalWaterTax: meteredTax + nonMeteredTax,
    };
  }
}

export const waterBillingService = new WaterBillingService();
