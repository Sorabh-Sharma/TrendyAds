import { Router } from 'express';
import { AuthController } from './auth.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();
const controller = new AuthController();

// Public onboarding routes
router.post('/register', (req, res) => controller.register(req, res));
router.post('/login', (req, res) => controller.login(req, res));
router.post('/refresh', (req, res) => controller.refresh(req, res));

// Authenticated session routes
router.post('/logout', authMiddleware, (req, res) => controller.logout(req, res));
router.get('/me', authMiddleware, (req, res) => controller.me(req, res));

export default router;
