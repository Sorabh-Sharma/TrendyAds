import { UploadRepository } from './upload.repository';
import { cloudinary } from '../../config/cloudinary.config';
import { Prisma } from '@prisma/client';

const uploadRepository = new UploadRepository();

export class UploadService {
  async processUpload(userId: string, file: Express.Multer.File) {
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

  async getUserUploads(userId: string) {
    return uploadRepository.getUploadsByUser(userId);
  }

  async attachToAdvertisement(uploadId: string, advertisementId: string, userId: string, role: string) {
    const upload = await uploadRepository.findById(uploadId);
    if (!upload) throw new Error('Upload not found');
    if (upload.userId !== userId && role !== 'ADMIN') throw new Error('Access denied');

    return uploadRepository.setAdvertisementId(uploadId, advertisementId);
  }

  async deleteUpload(uploadId: string, userId: string, role: string) {
    const upload = await uploadRepository.findById(uploadId);
    if (!upload) throw new Error('Upload not found');
    if (upload.userId !== userId && role !== 'ADMIN') throw new Error('Access denied');

    // Remove from Cloudinary
    await cloudinary.uploader.destroy(upload.publicId, { resource_type: upload.resourceType });
    
    // Remove from Database
    return uploadRepository.deleteUploadRecord(uploadId);
  }
}
