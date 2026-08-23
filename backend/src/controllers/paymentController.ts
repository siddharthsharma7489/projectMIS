import { Response } from 'express';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';
import { taxService } from '../services/taxCalculation';
import { createAuditLog } from './authController';

/** Mock payment gateway — replace with Razorpay/PayU when client provides credentials */
export async function createPayment(req: AuthRequest, res: Response) {
  const { propertyUid, amount, mode } = req.body;

  const property = await prisma.property.findFirst({ where: { uid: propertyUid } });
  if (!property) throw new AppError('Property not found', 404);

  const dueAmount = await taxService.getDueAmount(property);
  if (amount > dueAmount) throw new AppError('Amount exceeds due balance', 400);

  const transactionRef = `MOCK-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  const payment = await prisma.payment.create({
    data: {
      propertyUid,
      amount,
      mode: mode || 'UPI',
      status: 'SUCCESS',
      transactionRef,
      paidAt: new Date(),
    },
  });

  if (req.user) {
    await createAuditLog(req.user.userId, 'CREATE', 'Payment', payment.id, req.ip);
  }

  res.status(201).json(payment);
}

export async function listPayments(req: AuthRequest, res: Response) {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const propertyUid = req.query.propertyUid ? parseInt(req.query.propertyUid as string) : undefined;

  const where = propertyUid ? { propertyUid } : {};

  const [data, total] = await Promise.all([
    prisma.payment.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { property: { select: { ownerName: true, propertyAddress: true, ward: true } } },
    }),
    prisma.payment.count({ where }),
  ]);

  res.json({ data, total, page, limit, totalPages: Math.ceil(total / limit) });
}

export async function getReceipt(req: AuthRequest, res: Response) {
  const payment = await prisma.payment.findUnique({
    where: { id: req.params.id },
    include: { property: true },
  });
  if (!payment) throw new AppError('Payment not found', 404);
  res.json(payment);
}
