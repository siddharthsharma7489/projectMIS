import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, requireRole, optionalAuth } from '../middleware/auth';
import * as grievance from '../controllers/grievanceController';

const router = Router();

router.post('/', optionalAuth, asyncHandler(grievance.createGrievance));
router.get('/', authenticate, asyncHandler(grievance.listGrievances));
router.patch('/:id', authenticate, requireRole('CLERK', 'OFFICER', 'ADMIN'), asyncHandler(grievance.updateGrievance));

export default router;
