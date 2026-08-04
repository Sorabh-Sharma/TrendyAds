import { Request, Response } from 'express';
import { AnalyticsService } from './analytics.service';

const analyticsService = new AnalyticsService();

export class AnalyticsController {
  private getAdId(req: Request) {
    const adId = req.body?.adId || req.params?.adId;
    if (typeof adId !== 'string' || !adId.trim()) {
      throw new Error('Missing adId');
    }
    return adId;
  }

  async trackImpression(req: Request, res: Response) {
    try {
      const adId = this.getAdId(req);
      await analyticsService.logImpression(adId);
      return res.status(200).json({ message: 'Impression tracked' });
    } catch (err: any) {
      return res.status(400).json({ message: err.message || 'Failed to track' });
    }
  }

  async trackClick(req: Request, res: Response) {
    try {
      const adId = this.getAdId(req);
      await analyticsService.logClick(adId);
      return res.status(200).json({ message: 'Click tracked' });
    } catch (err: any) {
      return res.status(400).json({ message: err.message || 'Failed to track' });
    }
  }

  async trackConversion(req: Request, res: Response) {
    try {
      const adId = this.getAdId(req);
      await analyticsService.logConversion(adId);
      return res.status(200).json({ message: 'Conversion tracked' });
    } catch (err: any) {
      return res.status(400).json({ message: err.message || 'Failed to track' });
    }
  }

  async getAdAnalytics(req: Request, res: Response) {
    try {
      const adId = this.getAdId(req);
      const { start, end } = req.query;

      if (start && typeof start !== 'string') {
        throw new Error('Invalid start date');
      }

      if (end && typeof end !== 'string') {
        throw new Error('Invalid end date');
      }

      const stats = await analyticsService.getAnalytics(adId, start as string, end as string);
      return res.status(200).json({ data: stats });
    } catch (err: any) {
      return res.status(400).json({ message: err.message || 'Failed to fetch analytics' });
    }
  }
}
