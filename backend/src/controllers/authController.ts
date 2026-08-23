import prisma from '../lib/prisma';
import bcrypt from 'bcryptjs';
import { signAccessToken, signRefreshToken } from '../lib/jwt';
import { AppError } from '../middleware/errorHandler';

export async function loginUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new AppError('Invalid email or password', 401);

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) throw new AppError('Invalid email or password', 401);

  const payload = { userId: user.id, email: user.email, role: user.role };
  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role, wardAssigned: user.wardAssigned },
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken(payload),
  };
}

export async function refreshTokens(refreshToken: string) {
  const { verifyRefreshToken } = await import('../lib/jwt');
  const payload = verifyRefreshToken(refreshToken);
  const user = await prisma.user.findUnique({ where: { id: payload.userId } });
  if (!user) throw new AppError('User not found', 401);

  const newPayload = { userId: user.id, email: user.email, role: user.role };
  return {
    accessToken: signAccessToken(newPayload),
    refreshToken: signRefreshToken(newPayload),
  };
}

export async function getMe(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, wardAssigned: true, createdAt: true },
  });
  if (!user) throw new AppError('User not found', 404);
  return user;
}

export async function createAuditLog(
  userId: string,
  action: string,
  entity: string,
  entityId?: string,
  ipAddress?: string
) {
  return prisma.auditLog.create({
    data: { userId, action, entity, entityId, ipAddress },
  });
}
