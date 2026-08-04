"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const campaign_controller_1 = require("./campaign.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
const controller = new campaign_controller_1.CampaignController();
// Authenticated user routes (Advertisers)
// Since campaigns are strictly owned by users, all routes require auth
router.post('/', auth_middleware_1.authMiddleware, (req, res) => controller.create(req, res));
router.get('/', auth_middleware_1.authMiddleware, (req, res) => controller.getMyCampaigns(req, res));
router.get('/:id', auth_middleware_1.authMiddleware, (req, res) => controller.getCampaign(req, res));
router.put('/:id', auth_middleware_1.authMiddleware, (req, res) => controller.update(req, res));
router.delete('/:id', auth_middleware_1.authMiddleware, (req, res) => controller.delete(req, res));
exports.default = router;
//# sourceMappingURL=campaign.routes.js.map