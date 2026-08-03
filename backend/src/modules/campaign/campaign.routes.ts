import { Router } from 'express';
import { CampaignController } from './campaign.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();
const controller = new CampaignController();

// Authenticated user routes (Advertisers)
// Since campaigns are strictly owned by users, all routes require auth
router.post('/', authMiddleware, (req, res) => controller.create(req, res));
router.get('/', authMiddleware, (req, res) => controller.getMyCampaigns(req, res));
router.get('/:id', authMiddleware, (req, res) => controller.getCampaign(req, res));
router.put('/:id', authMiddleware, (req, res) => controller.update(req, res));
router.delete('/:id', authMiddleware, (req, res) => controller.delete(req, res));

export default router;
