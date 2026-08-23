import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate, requireRole, optionalAuth } from '../middleware/auth';
import * as property from '../controllers/propertyController';

const router = Router();

router.get('/public/search', asyncHandler(property.getPublicProperty));
router.get('/gis', asyncHandler(property.getGisProperties));
router.get('/wards', optionalAuth, asyncHandler(property.getWards));
router.get('/categories', optionalAuth, asyncHandler(property.getCategories));

router.get('/', authenticate, asyncHandler(property.listProperties));
router.get('/:uid', authenticate, asyncHandler(property.getProperty));
router.patch('/:uid', authenticate, requireRole('OFFICER', 'ADMIN'), asyncHandler(property.updateProperty));

export default router;
