"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const upload_controller_1 = require("./upload.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const cloudinary_config_1 = require("../../config/cloudinary.config");
const router = (0, express_1.Router)();
const controller = new upload_controller_1.UploadController();
// All upload routes require authentication
router.post('/', auth_middleware_1.authMiddleware, cloudinary_config_1.uploadMiddleWare.single('file'), (req, res) => controller.uploadFile(req, res));
router.get('/', auth_middleware_1.authMiddleware, (req, res) => controller.getMyUploads(req, res));
router.put('/:id/attach', auth_middleware_1.authMiddleware, (req, res) => controller.attachToAd(req, res));
router.delete('/:id', auth_middleware_1.authMiddleware, (req, res) => controller.delete(req, res));
exports.default = router;
//# sourceMappingURL=upload.routes.js.map