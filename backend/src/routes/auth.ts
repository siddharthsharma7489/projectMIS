import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import * as auth from '../controllers/authController';

const router = Router();

router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await auth.loginUser(email, password);
  res.json(result);
}));

router.post('/refresh', asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  const result = await auth.refreshTokens(refreshToken);
  res.json(result);
}));

router.get('/me', authenticate, asyncHandler(async (req, res) => {
  const user = await auth.getMe(req.user!.userId);
  res.json(user);
}));

export default router;
