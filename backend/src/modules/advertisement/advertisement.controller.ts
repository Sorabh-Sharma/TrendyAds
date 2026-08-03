import { Request, Response } from 'express';
import { AdvertisementService } from './advertisement.service';
import { createAdSchema, updateAdSchema } from './advertisement.validator';
import { z } from 'zod';

const adService = new AdvertisementService();

export class AdvertisementController {
  async create(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const validatedData = createAdSchema.parse(req.body);
      const ad = await adService.createAd(userId, validatedData);
      
      return res.status(201).json({ message: 'Advertisement created successfully', data: ad });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(400).json({ message: error.message });
    }
  }

  async getMyAds(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const ads = await adService.getUserAds(userId);
      return res.status(200).json({ data: ads });
    } catch (error: any) {
      return res.status(500).json({ message: 'Failed to retrieve your ads' });
    }
  }

  async getActiveAds(req: Request, res: Response) {
    try {
      const ads = await adService.getAllActiveAds();
      return res.status(200).json({ data: ads });
    } catch (error: any) {
      return res.status(500).json({ message: 'Failed to retrieve active ads' });
    }
  }

  async getAd(req: Request, res: Response) {
    try {
      const ad = await adService.getAdById(req.params.id);
      return res.status(200).json({ data: ad });
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      const role = req.user?.role;
      if (!userId || !role) return res.status(401).json({ message: 'Unauthorized' });

      const validatedData = updateAdSchema.parse(req.body);
      const ad = await adService.updateAd(req.params.id, userId, role, validatedData);
      
      return res.status(200).json({ message: 'Advertisement updated', data: ad });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(403).json({ message: error.message });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      const role = req.user?.role;
      if (!userId || !role) return res.status(401).json({ message: 'Unauthorized' });

      await adService.deleteAd(req.params.id, userId, role);
      return res.status(200).json({ message: 'Advertisement deleted successfully' });
    } catch (error: any) {
      return res.status(403).json({ message: error.message });
    }
  }
}
