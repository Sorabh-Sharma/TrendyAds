import { Router } from 'express';
import { NotificationController } from './notification.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();
const controller = new NotificationController();

// Only authenticated users can access their notifications
router.get('/', authMiddleware, (req, res) => controller.getNotifications(req, res));
router.patch('/read-all', authMiddleware, (req, res) => controller.markAllRead(req, res));
router.patch('/:id/read', authMiddleware, (req, res) => controller.markRead(req, res));

export default router;
