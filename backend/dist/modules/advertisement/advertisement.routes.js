"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const advertisement_controller_1 = require("./advertisement.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
const controller = new advertisement_controller_1.AdvertisementController();
// Public / Marketplace routes
router.get('/active', (req, res) => controller.getActiveAds(req, res));
router.get('/:id', (req, res) => controller.getAd(req, res));
// Authenticated user routes (Advertisers)
router.post('/', auth_middleware_1.authMiddleware, (req, res) => controller.create(req, res));
router.get('/', auth_middleware_1.authMiddleware, (req, res) => controller.getMyAds(req, res));
router.put('/:id', auth_middleware_1.authMiddleware, (req, res) => controller.update(req, res));
router.delete('/:id', auth_middleware_1.authMiddleware, (req, res) => controller.delete(req, res));
exports.default = router;
//# sourceMappingURL=advertisement.routes.js.map