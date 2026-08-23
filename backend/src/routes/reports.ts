import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, requireRole } from '../middleware/auth';
import * as report from '../controllers/reportController';

const router = Router();

router.get('/export', authenticate, requireRole('OFFICER', 'ADMIN'), asyncHandler(report.exportReport));

export default router;
