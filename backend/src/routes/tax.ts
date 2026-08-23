import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as tax from '../controllers/taxController';

const router = Router();

router.get('/summary', authenticate, asyncHandler(tax.getTaxSummary));
router.get('/defaulters', authenticate, asyncHandler(tax.getDefaulters));
router.get('/water-summary', authenticate, asyncHandler(tax.getWaterSummary));

export default router;
