import { Response } from 'express';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';
import { taxService } from '../services/taxCalculation';
import { createAuditLog } from './authController';

export async function listProperties(req: AuthRequest, res: Response) {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const ward = req.query.ward as string;
  const category = req.query.category as string;
  const search = req.query.search as string;

  const where: Record<string, unknown> = {};
  if (ward) where.ward = ward;
  if (category) where.propertyCategory = category;
  if (search) {
    where.OR = [
      { ownerName: { contains: search, mode: 'insensitive' } },
      { propertyAddress: { contains: search, mode: 'insensitive' } },
      { uniqueId: { contains: search, mode: 'insensitive' } },
    ];
    const uidNum = parseInt(search);
    if (!isNaN(uidNum)) where.OR.push({ uid: uidNum });
  }

  const [data, total] = await Promise.all([
    prisma.property.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { uid: 'asc' },
    }),
    prisma.property.count({ where }),
  ]);

  res.json({ data, total, page, limit, totalPages: Math.ceil(total / limit) });
}

export async function getProperty(req: AuthRequest, res: Response) {
  const uid = parseInt(req.params.uid);
  const property = await prisma.property.findFirst({ where: { uid } });
  if (!property) throw new AppError('Property not found', 404);

  const dueAmount = await taxService.getDueAmount(property);
  const paidAmount = await taxService.getPaidAmount(property.uid);
  const payments = await prisma.payment.findMany({
    where: { propertyUid: uid },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });

  res.json({ ...property, dueAmount, paidAmount, payments });
}

export async function getPublicProperty(req: AuthRequest, res: Response) {
  const search = (req.query.search as string)?.trim();
  if (!search) throw new AppError('Search query required', 400);

  const uidNum = parseInt(search);
  const property = await prisma.property.findFirst({
    where: {
      OR: [
        ...(isNaN(uidNum) ? [] : [{ uid: uidNum }]),
        { uniqueId: search },
        { propertyAddress: { contains: search, mode: 'insensitive' } },
      ],
    },
    select: {
      uid: true,
      uniqueId: true,
      ownerName: true,
      propertyAddress: true,
      ward: true,
      propertyCategory: true,
      houseTaxRs: true,
      waterTaxRs: true,
    },
  });

  if (!property) throw new AppError('Property not found', 404);

  const fullProperty = await prisma.property.findFirst({ where: { uid: property.uid } });
  const dueAmount = fullProperty ? await taxService.getDueAmount(fullProperty) : 0;

  res.json({ ...property, dueAmount });
}

export async function updateProperty(req: AuthRequest, res: Response) {
  const uid = parseInt(req.params.uid);
  const { propertyCategory, propertyType, propertySubCategory } = req.body;

  const property = await prisma.property.findFirst({ where: { uid } });
  if (!property) throw new AppError('Property not found', 404);

  const updated = await prisma.property.update({
    where: { uniqueId: property.uniqueId },
    data: {
      ...(propertyCategory && { propertyCategory }),
      ...(propertyType && { propertyType }),
      ...(propertySubCategory !== undefined && { propertySubCategory }),
    },
  });

  if (req.user) {
    await createAuditLog(req.user.userId, 'UPDATE', 'Property', String(uid), req.ip);
  }

  res.json(updated);
}

export async function getGisProperties(_req: AuthRequest, res: Response) {
  const properties = await prisma.property.findMany({
    select: {
      uid: true,
      latitude: true,
      longitude: true,
      propertyCategory: true,
      ownerName: true,
      propertyAddress: true,
      ward: true,
      houseTaxRs: true,
    },
  });

  res.json({
    type: 'FeatureCollection',
    features: properties.map((p) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [p.longitude, p.latitude] },
      properties: {
        uid: p.uid,
        category: p.propertyCategory,
        ownerName: p.ownerName,
        address: p.propertyAddress,
        ward: p.ward,
        houseTaxRs: p.houseTaxRs,
      },
    })),
  });
}

export async function getWards(_req: AuthRequest, res: Response) {
  const wards = await prisma.property.groupBy({
    by: ['ward'],
    _count: true,
    orderBy: { ward: 'asc' },
  });
  res.json(wards.map((w) => ({ ward: w.ward, count: w._count })));
}

export async function getCategories(_req: AuthRequest, res: Response) {
  const categories = await prisma.property.groupBy({
    by: ['propertyCategory'],
    _count: true,
  });
  res.json(categories.map((c) => ({ category: c.propertyCategory, count: c._count })));
}
