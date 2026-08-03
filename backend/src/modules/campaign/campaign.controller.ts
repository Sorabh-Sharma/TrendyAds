import { Request, Response } from 'express';
import { CampaignService } from './campaign.service';
import { createCampaignSchema, updateCampaignSchema } from './campaign.validator';
import { z } from 'zod';

const campaignService = new CampaignService();

export class CampaignController {
  async create(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const validatedData = createCampaignSchema.parse(req.body);
      
      // Convert date strings to Data objects if provided
      const dataToSave = {
        ...validatedData,
        startDate: validatedData.startDate ? new Date(validatedData.startDate) : undefined,
        endDate: validatedData.endDate ? new Date(validatedData.endDate) : undefined,
      };

      const campaign = await campaignService.createCampaign(userId, dataToSave);
      
      return res.status(201).json({ message: 'Campaign created successfully', data: campaign });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(400).json({ message: error.message });
    }
  }

  async getMyCampaigns(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const campaigns = await campaignService.getUserCampaigns(userId);
      return res.status(200).json({ data: campaigns });
    } catch (error: any) {
      return res.status(500).json({ message: 'Failed to retrieve campaigns' });
    }
  }

  async getCampaign(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      const role = req.user?.role;
      if (!userId || !role) return res.status(401).json({ message: 'Unauthorized' });

      const campaign = await campaignService.getCampaignById(req.params.id, userId, role);
      return res.status(200).json({ data: campaign });
    } catch (error: any) {
      return res.status(403).json({ message: error.message });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      const role = req.user?.role;
      if (!userId || !role) return res.status(401).json({ message: 'Unauthorized' });

      const validatedData = updateCampaignSchema.parse(req.body);
      
      const dataToUpdate = { ...validatedData } as any;
      if (validatedData.startDate) dataToUpdate.startDate = new Date(validatedData.startDate);
      if (validatedData.endDate) dataToUpdate.endDate = new Date(validatedData.endDate);

      const campaign = await campaignService.updateCampaign(req.params.id, userId, role, dataToUpdate);
      
      return res.status(200).json({ message: 'Campaign updated', data: campaign });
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

      await campaignService.deleteCampaign(req.params.id, userId, role);
      return res.status(200).json({ message: 'Campaign deleted successfully' });
    } catch (error: any) {
      return res.status(403).json({ message: error.message });
    }
  }
}
