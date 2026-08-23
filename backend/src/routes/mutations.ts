import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, requireRole, optionalAuth } from '../middleware/auth';
import * as mutation from '../controllers/mutationController';

const router = Router();

router.get('/', authenticate, asyncHandler(mutation.listMutationRequests));
router.post('/', optionalAuth, asyncHandler(mutation.createMutationRequest));
router.get('/track/:id', asyncHandler(mutation.trackMutationRequest));
router.patch('/:id', authenticate, requireRole('CLERK', 'OFFICER', 'ADMIN'), asyncHandler(mutation.updateMutationRequest));

export default router;
