"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const role_middleware_1 = require("../../middleware/role.middleware");
const router = (0, express_1.Router)();
const controller = new user_controller_1.UserController();
// Personal profile routes
router.get('/profile', auth_middleware_1.authMiddleware, (req, res) => controller.getProfile(req, res));
router.put('/profile', auth_middleware_1.authMiddleware, (req, res) => controller.updateProfile(req, res));
// Admin routes for user management
router.get('/', auth_middleware_1.authMiddleware, (0, role_middleware_1.roleMiddleware)(['ADMIN']), (req, res) => controller.getAllUsers(req, res));
router.delete('/:id', auth_middleware_1.authMiddleware, (0, role_middleware_1.roleMiddleware)(['ADMIN']), (req, res) => controller.deleteUser(req, res));
exports.default = router;
//# sourceMappingURL=user.routes.js.map