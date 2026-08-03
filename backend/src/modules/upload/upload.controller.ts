import { Request, Response } from 'express';
import { UploadService } from './upload.service';
import { attachUploadSchema } from './upload.validator';
import { z } from 'zod';

const uploadService = new UploadService();

export class UploadController {
  async uploadFile(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      if (!req.file) {
        return res.status(400).json({ message: 'No file provided' });
      }

      const uploadRecord = await uploadService.processUpload(userId, req.file);
      
      return res.status(201).json({ 
        message: 'File uploaded successfully', 
        data: uploadRecord 
      });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Upload failed' });
    }
  }

  async getMyUploads(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const uploads = await uploadService.getUserUploads(userId);
      return res.status(200).json({ data: uploads });
    } catch (error: any) {
      return res.status(500).json({ message: 'Failed to retrieve uploads' });
    }
  }

  async attachToAd(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      const role = req.user?.role;
      if (!userId || !role) return res.status(401).json({ message: 'Unauthorized' });

      const validatedData = attachUploadSchema.parse(req.body);
      const updatedUpload = await uploadService.attachToAdvertisement(
        req.params.id, 
        validatedData.advertisementId, 
        userId, 
        role
      );
      
      return res.status(200).json({ message: 'Upload attached to advertisement', data: updatedUpload });
    } catch (error: any) {
      if (error instanceof z.ZodError) return res.status(400).json({ errors: error.errors });
      return res.status(403).json({ message: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      const role = req.user?.role;
      if (!userId || !role) return res.status(401).json({ message: 'Unauthorized' });

      await uploadService.deleteUpload(req.params.id, userId, role);
      return res.status(200).json({ message: 'Upload deleted from Cloudinary and Database' });
    } catch (error: any) {
      return res.status(403).json({ message: error.message });
    }
  }
}
