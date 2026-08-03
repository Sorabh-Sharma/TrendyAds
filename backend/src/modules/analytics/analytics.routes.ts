import { Router } from 'express';
import { AnalyticsController } from './analytics.controller';
import { authMiddleware } from '../../middleware/auth.middleware';

const router = Router();
const controller = new AnalyticsController();

// Tracking routes (Public / open for tracking beacons)
router.post('/track/impression', (req, res) => controller.trackImpression(req, res));
router.post('/track/click', (req, res) => controller.trackClick(req, res));
router.post('/track/conversion', (req, res) => controller.trackConversion(req, res));

// Data Retrieval Routes (Authenticated)
router.get('/:adId', authMiddleware, (req, res) => controller.getAdAnalytics(req, res));

export default router;
