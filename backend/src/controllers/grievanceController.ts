import { Response } from 'express';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

export async function createGrievance(req: AuthRequest, res: Response) {
  const { propertyUid, citizenName, mobile, category, description } = req.body;
  if (!citizenName || !mobile || !category || !description) {
    throw new AppError('All fields are required', 400);
  }

  const grievance = await prisma.grievance.create({
    data: {
      propertyUid: propertyUid ? parseInt(propertyUid) : undefined,
      citizenName,
      mobile,
      category,
      description,
    },
  });

  res.status(201).json(grievance);
}

export async function listGrievances(req: AuthRequest, res: Response) {
  const status = req.query.status as string;
  const where = status ? { status: status as never } : {};

  const data = await prisma.grievance.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: { property: { select: { uid: true, ownerName: true, propertyAddress: true } } },
  });
  res.json(data);
}

export async function updateGrievance(req: AuthRequest, res: Response) {
  const { status } = req.body;
  const updated = await prisma.grievance.update({
    where: { id: req.params.id },
    data: { status },
  });
  res.json(updated);
}

export async function listAlertLogs(req: AuthRequest, res: Response) {
  const data = await prisma.alertLog.findMany({
    orderBy: { sentAt: 'desc' },
    take: 100,
    include: { property: { select: { uid: true, ownerName: true, ownerMobile: true } } },
  });
  res.json(data);
}

/** Mock SMS/WhatsApp send — logs to AlertLog, no real API */
export async function sendBulkReminder(req: AuthRequest, res: Response) {
  const { propertyUids, channel, message } = req.body;

  if (!propertyUids?.length) throw new AppError('Property UIDs required', 400);

  const defaultMessage =
    message ||
    'Dear citizen, your property tax/water dues are pending. Please pay at the Nagar Panchayat office or online portal.';

  const logs = await Promise.all(
    propertyUids.map((uid: number) =>
      prisma.alertLog.create({
        data: {
          propertyUid: uid,
          channel: channel || 'SMS',
          message: defaultMessage,
          status: 'SENT',
        },
      })
    )
  );

  res.json({ sent: logs.length, logs });
}
