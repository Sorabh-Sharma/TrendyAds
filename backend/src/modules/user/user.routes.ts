import { Router } from 'express';
import { UserController } from './user.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { roleMiddleware } from '../../middleware/role.middleware';

const router = Router();
const controller = new UserController();

// Personal profile routes
router.get('/profile', authMiddleware, (req, res) => controller.getProfile(req, res));
router.put('/profile', authMiddleware, (req, res) => controller.updateProfile(req, res));

// Admin routes for user management
router.get('/', authMiddleware, roleMiddleware(['ADMIN']), (req, res) => controller.getAllUsers(req, res));
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), (req, res) => controller.deleteUser(req, res));

export default router;
