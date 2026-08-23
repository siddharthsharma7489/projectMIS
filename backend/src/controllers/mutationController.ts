import { Response } from 'express';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';
import { createAuditLog } from './authController';

export async function listMutationRequests(req: AuthRequest, res: Response) {
  const status = req.query.status as string;
  const where = status ? { status: status as never } : {};

  const data = await prisma.mutationRequest.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      property: { select: { uid: true, ownerName: true, propertyAddress: true, propertyCategory: true } },
      assignedOfficer: { select: { id: true, name: true } },
    },
  });
  res.json(data);
}

export async function createMutationRequest(req: AuthRequest, res: Response) {
  const { propertyUid, applicantName, applicantMobile, requestType, description } = req.body;

  const property = await prisma.property.findFirst({ where: { uid: propertyUid } });
  if (!property) throw new AppError('Property not found', 404);

  const request = await prisma.mutationRequest.create({
    data: { propertyUid, applicantName, applicantMobile, requestType, description },
  });

  res.status(201).json(request);
}

export async function updateMutationRequest(req: AuthRequest, res: Response) {
  const { status, assignedOfficerId, propertyCategory, propertyType } = req.body;

  const existing = await prisma.mutationRequest.findUnique({ where: { id: req.params.id } });
  if (!existing) throw new AppError('Mutation request not found', 404);

  const updated = await prisma.mutationRequest.update({
    where: { id: req.params.id },
    data: {
      ...(status && { status }),
      ...(assignedOfficerId !== undefined && { assignedOfficerId }),
    },
    include: { property: true },
  });

  if (status === 'APPROVED' && (propertyCategory || propertyType)) {
    await prisma.property.update({
      where: { uniqueId: updated.property.uniqueId },
      data: {
        ...(propertyCategory && { propertyCategory }),
        ...(propertyType && { propertyType }),
      },
    });
  }

  if (req.user) {
    await createAuditLog(req.user.userId, 'UPDATE', 'MutationRequest', req.params.id, req.ip);
  }

  res.json(updated);
}

export async function trackMutationRequest(req: AuthRequest, res: Response) {
  const request = await prisma.mutationRequest.findUnique({
    where: { id: req.params.id },
    select: {
      id: true,
      status: true,
      requestType: true,
      createdAt: true,
      updatedAt: true,
      property: { select: { uid: true, ownerName: true } },
    },
  });
  if (!request) throw new AppError('Application not found', 404);
  res.json(request);
}
