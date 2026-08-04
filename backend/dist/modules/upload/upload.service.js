"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadService = void 0;
const upload_repository_1 = require("./upload.repository");
const cloudinary_config_1 = require("../../config/cloudinary.config");
const uploadRepository = new upload_repository_1.UploadRepository();
class UploadService {
    async processUpload(userId, file) {
        // Cloudinary injects properties like path (which is the secure_url) and filename (public_id)
        const url = file.path;
        const publicId = file.filename;
        // Multer provides these from the HTTP body
        const resourceType = file.mimetype.startsWith('video') ? 'video' : 'image';
        const bytes = file.size;
        const format = file.mimetype.split('/')[1] || 'unknown';
        return uploadRepository.saveUploadRecord({
            userId,
            url,
            publicId,
            resourceType,
            format: format,
            bytes: bytes,
        });
    }
    async getUserUploads(userId) {
        return uploadRepository.getUploadsByUser(userId);
    }
    async attachToAdvertisement(uploadId, advertisementId, userId, role) {
        const upload = await uploadRepository.findById(uploadId);
        if (!upload)
            throw new Error('Upload not found');
        if (upload.userId !== userId && role !== 'ADMIN')
            throw new Error('Access denied');
        return uploadRepository.setAdvertisementId(uploadId, advertisementId);
    }
    async deleteUpload(uploadId, userId, role) {
        const upload = await uploadRepository.findById(uploadId);
        if (!upload)
            throw new Error('Upload not found');
        if (upload.userId !== userId && role !== 'ADMIN')
            throw new Error('Access denied');
        // Remove from Cloudinary
        await cloudinary_config_1.cloudinary.uploader.destroy(upload.publicId, { resource_type: upload.resourceType });
        // Remove from Database
        return uploadRepository.deleteUploadRecord(uploadId);
    }
}
exports.UploadService = UploadService;
//# sourceMappingURL=upload.service.js.map