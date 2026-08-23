import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, optionalAuth } from '../middleware/auth';
import * as payment from '../controllers/paymentController';

const router = Router();

router.get('/', authenticate, asyncHandler(payment.listPayments));
router.post('/', optionalAuth, asyncHandler(payment.createPayment));
router.get('/:id/receipt', optionalAuth, asyncHandler(payment.getReceipt));

export default router;
