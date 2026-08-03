import { Router } from 'express';
import { UploadController } from './upload.controller';
import { authMiddleware } from '../../middleware/auth.middleware';
import { uploadMiddleWare } from '../../config/cloudinary.config';

const router = Router();
const controller = new UploadController();

// All upload routes require authentication
router.post('/', authMiddleware, uploadMiddleWare.single('file'), (req, res) => controller.uploadFile(req, res));
router.get('/', authMiddleware, (req, res) => controller.getMyUploads(req, res));
router.put('/:id/attach', authMiddleware, (req, res) => controller.attachToAd(req, res));
router.delete('/:id', authMiddleware, (req, res) => controller.delete(req, res));

export default router;
