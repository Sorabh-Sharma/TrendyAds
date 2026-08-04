import { Request, Response } from 'express';
import { AdminService } from './admin.service';
import { Role } from '@prisma/client';

const adminService = new AdminService();

export class AdminController {
  async getDashboardStats(req: Request, res: Response) {
    try {
      const stats = await adminService.getDashboardStats();
      return res.status(200).json({ data: stats });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Failed to retrieve admin dashboard stats' });
    }
  }

  async getUsers(req: Request, res: Response) {
    try {
      const users = await adminService.getUsers();
      return res.status(200).json({ data: users });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Failed to retrieve users' });
    }
  }

  async getUser(req: Request, res: Response) {
    try {
      const user = await adminService.getUserById(req.params.id);
      return res.status(200).json({ data: user });
    } catch (error: any) {
      return res.status(404).json({ message: error.message || 'User not found' });
    }
  }

  async updateUserRole(req: Request, res: Response) {
    try {
      const role = req.body.role as Role;
      const user = await adminService.updateUserRole(req.params.id, role);
      return res.status(200).json({ message: 'User role updated', data: user });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to update user role' });
    }
  }

  async suspendUser(req: Request, res: Response) {
    try {
      const user = await adminService.suspendUser(req.params.id);
      return res.status(200).json({ message: 'User suspended', data: user });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to suspend user' });
    }
  }

  async unsuspendUser(req: Request, res: Response) {
    try {
      const user = await adminService.unsuspendUser(req.params.id);
      return res.status(200).json({ message: 'User unsuspended', data: user });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to unsuspend user' });
    }
  }

  async getPendingAds(req: Request, res: Response) {
    try {
      const ads = await adminService.getPendingAds();
      return res.status(200).json({ data: ads });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Failed to retrieve pending ads' });
    }
  }

  async approveAd(req: Request, res: Response) {
    try {
      const ad = await adminService.approveAd(req.params.id);
      return res.status(200).json({ message: 'Advertisement approved', data: ad });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to approve advertisement' });
    }
  }

  async rejectAd(req: Request, res: Response) {
    try {
      const ad = await adminService.rejectAd(req.params.id);
      return res.status(200).json({ message: 'Advertisement rejected', data: ad });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to reject advertisement' });
    }
  }

  async getPendingCampaigns(req: Request, res: Response) {
    try {
      const campaigns = await adminService.getPendingCampaigns();
      return res.status(200).json({ data: campaigns });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Failed to retrieve pending campaigns' });
    }
  }

  async approveCampaign(req: Request, res: Response) {
    try {
      const campaign = await adminService.approveCampaign(req.params.id);
      return res.status(200).json({ message: 'Campaign approved', data: campaign });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to approve campaign' });
    }
  }

  async rejectCampaign(req: Request, res: Response) {
    try {
      const campaign = await adminService.rejectCampaign(req.params.id);
      return res.status(200).json({ message: 'Campaign rejected', data: campaign });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to reject campaign' });
    }
  }
}
