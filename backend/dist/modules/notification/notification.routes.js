"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const notification_controller_1 = require("./notification.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
const controller = new notification_controller_1.NotificationController();
// Only authenticated users can access their notifications
router.get('/', auth_middleware_1.authMiddleware, (req, res) => controller.getNotifications(req, res));
router.patch('/read-all', auth_middleware_1.authMiddleware, (req, res) => controller.markAllRead(req, res));
router.patch('/:id/read', auth_middleware_1.authMiddleware, (req, res) => controller.markRead(req, res));
exports.default = router;
//# sourceMappingURL=notification.routes.js.map