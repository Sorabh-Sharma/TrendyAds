"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const analytics_controller_1 = require("./analytics.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
const controller = new analytics_controller_1.AnalyticsController();
router.post('/track/impression', (req, res) => controller.trackImpression(req, res));
router.post('/track/click', (req, res) => controller.trackClick(req, res));
router.post('/track/conversion', (req, res) => controller.trackConversion(req, res));
router.get('/:adId', auth_middleware_1.authMiddleware, (req, res) => controller.getAdAnalytics(req, res));
exports.default = router;
//# sourceMappingURL=analytics.routes.js.map