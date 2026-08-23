import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, requireRole } from '../middleware/auth';
import * as user from '../controllers/userController';

const router = Router();

router.get('/', authenticate, requireRole('ADMIN'), asyncHandler(user.listUsers));
router.post('/', authenticate, requireRole('ADMIN'), asyncHandler(user.createUser));
router.get('/audit-logs', authenticate, requireRole('ADMIN', 'OFFICER'), asyncHandler(user.listAuditLogs));

export default router;
