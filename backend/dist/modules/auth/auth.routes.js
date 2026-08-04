"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
const controller = new auth_controller_1.AuthController();
// Public onboarding routes
router.post('/register', (req, res) => controller.register(req, res));
router.post('/login', (req, res) => controller.login(req, res));
router.post('/refresh', (req, res) => controller.refresh(req, res));
// Authenticated session routes
router.post('/logout', auth_middleware_1.authMiddleware, (req, res) => controller.logout(req, res));
router.get('/me', auth_middleware_1.authMiddleware, (req, res) => controller.me(req, res));
exports.default = router;
//# sourceMappingURL=auth.routes.js.map