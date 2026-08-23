import { Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';
import { createAuditLog } from './authController';

export async function listUsers(_req: AuthRequest, res: Response) {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, wardAssigned: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json(users);
}

export async function createUser(req: AuthRequest, res: Response) {
  const { name, email, password, role, wardAssigned } = req.body;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new AppError('Email already registered', 409);

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: { name, email, passwordHash, role, wardAssigned },
    select: { id: true, name: true, email: true, role: true, wardAssigned: true, createdAt: true },
  });

  if (req.user) {
    await createAuditLog(req.user.userId, 'CREATE', 'User', user.id, req.ip);
  }

  res.status(201).json(user);
}

export async function listAuditLogs(req: AuthRequest, res: Response) {
  const logs = await prisma.auditLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: { user: { select: { name: true, email: true, role: true } } },
  });
  res.json(logs);
}
