import { Router } from 'express';
import { AdminController } from './admin.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { adminMiddleware } from '../../middleware/admin.middleware';

const router = Router();
const controller = new AdminController();

router.get('/dashboard', authMiddleware, adminMiddleware, (req, res) => controller.getDashboardStats(req, res));
router.get('/users', authMiddleware, adminMiddleware, (req, res) => controller.getUsers(req, res));
router.get('/users/:id', authMiddleware, adminMiddleware, (req, res) => controller.getUser(req, res));
router.patch('/users/:id/role', authMiddleware, adminMiddleware, (req, res) => controller.updateUserRole(req, res));
router.patch('/users/:id/suspend', authMiddleware, adminMiddleware, (req, res) => controller.suspendUser(req, res));
router.patch('/users/:id/unsuspend', authMiddleware, adminMiddleware, (req, res) => controller.unsuspendUser(req, res));

router.get('/ads/pending', authMiddleware, adminMiddleware, (req, res) => controller.getPendingAds(req, res));
router.patch('/ads/:id/approve', authMiddleware, adminMiddleware, (req, res) => controller.approveAd(req, res));
router.patch('/ads/:id/reject', authMiddleware, adminMiddleware, (req, res) => controller.rejectAd(req, res));

router.get('/campaigns/pending', authMiddleware, adminMiddleware, (req, res) => controller.getPendingCampaigns(req, res));
router.patch('/campaigns/:id/approve', authMiddleware, adminMiddleware, (req, res) => controller.approveCampaign(req, res));
router.patch('/campaigns/:id/reject', authMiddleware, adminMiddleware, (req, res) => controller.rejectCampaign(req, res));

export default router;
