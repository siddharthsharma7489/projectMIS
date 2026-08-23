import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, requireRole } from '../middleware/auth';
import * as grievance from '../controllers/grievanceController';

const router = Router();

router.get('/alerts', authenticate, asyncHandler(grievance.listAlertLogs));
router.post('/alerts/bulk', authenticate, requireRole('CLERK', 'OFFICER', 'ADMIN'), asyncHandler(grievance.sendBulkReminder));

export default router;
