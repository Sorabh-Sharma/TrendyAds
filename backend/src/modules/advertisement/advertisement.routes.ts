import { Router } from 'express';
import { AdvertisementController } from './advertisement.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();
const controller = new AdvertisementController();

// Public / Marketplace routes
router.get('/active', (req, res) => controller.getActiveAds(req, res));
router.get('/:id', (req, res) => controller.getAd(req, res));

// Authenticated user routes (Advertisers)
router.post('/', authMiddleware, (req, res) => controller.create(req, res));
router.get('/', authMiddleware, (req, res) => controller.getMyAds(req, res));
router.put('/:id', authMiddleware, (req, res) => controller.update(req, res));
router.delete('/:id', authMiddleware, (req, res) => controller.delete(req, res));

export default router;
