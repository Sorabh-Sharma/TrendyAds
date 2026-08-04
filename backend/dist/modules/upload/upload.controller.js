"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadController = void 0;
const upload_service_1 = require("./upload.service");
const upload_validator_1 = require("./upload.validator");
const zod_1 = require("zod");
const uploadService = new upload_service_1.UploadService();
class UploadController {
    async uploadFile(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            if (!req.file) {
                return res.status(400).json({ message: 'No file provided' });
            }
            const uploadRecord = await uploadService.processUpload(userId, req.file);
            return res.status(201).json({
                message: 'File uploaded successfully',
                data: uploadRecord
            });
        }
        catch (error) {
            return res.status(500).json({ message: error.message || 'Upload failed' });
        }
    }
    async getMyUploads(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const uploads = await uploadService.getUserUploads(userId);
            return res.status(200).json({ data: uploads });
        }
        catch (error) {
            return res.status(500).json({ message: 'Failed to retrieve uploads' });
        }
    }
    async attachToAd(req, res) {
        try {
            const userId = req.user?.userId;
            const role = req.user?.role;
            if (!userId || !role)
                return res.status(401).json({ message: 'Unauthorized' });
            const validatedData = upload_validator_1.attachUploadSchema.parse(req.body);
            const updatedUpload = await uploadService.attachToAdvertisement(req.params.id, validatedData.advertisementId, userId, role);
            return res.status(200).json({ message: 'Upload attached to advertisement', data: updatedUpload });
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError)
                return res.status(400).json({ errors: error.errors });
            return res.status(403).json({ message: error.message });
        }
    }
    async delete(req, res) {
        try {
            const userId = req.user?.userId;
            const role = req.user?.role;
            if (!userId || !role)
                return res.status(401).json({ message: 'Unauthorized' });
            await uploadService.deleteUpload(req.params.id, userId, role);
            return res.status(200).json({ message: 'Upload deleted from Cloudinary and Database' });
        }
        catch (error) {
            return res.status(403).json({ message: error.message });
        }
    }
}
exports.UploadController = UploadController;
//# sourceMappingURL=upload.controller.js.map