import { Request, Response } from 'express';
import { AnalyticsService } from './analytics.service';
// Could also check Ad ownership to restrict analytics, but assuming we have it in service / controller layer if needed

const analyticsService = new AnalyticsService();

export class AnalyticsController {
  
  // Public route used by embed tags or frontend to log an impression
  async trackImpression(req: Request, res: Response) {
    try {
      const { adId } = req.body;
      if (!adId) return res.status(400).json({ message: 'Missing adId' });
      await analyticsService.logImpression(adId);
      return res.status(200).json({ message: 'Impression tracked' });
    } catch(err) {
      return res.status(500).json({ message: 'Failed to track' });
    }
  }

  // Public route used by frontend when a user clicks the ad
  async trackClick(req: Request, res: Response) {
    try {
      const { adId } = req.body;
      if (!adId) return res.status(400).json({ message: 'Missing adId' });
      await analyticsService.logClick(adId);
      return res.status(200).json({ message: 'Click tracked' });
    } catch(err) {
      return res.status(500).json({ message: 'Failed to track' });
    }
  }

  // Public route used by frontend when a conversion event fires
  async trackConversion(req: Request, res: Response) {
    try {
      const { adId } = req.body;
      if (!adId) return res.status(400).json({ message: 'Missing adId' });
      await analyticsService.logConversion(adId);
      return res.status(200).json({ message: 'Conversion tracked' });
    } catch(err) {
      return res.status(500).json({ message: 'Failed to track' });
    }
  }

  // Protected route for advertisers to view their Ad performance
  async getAdAnalytics(req: Request, res: Response) {
    try {
      // In a real system, we must verify that `req.user.userId` owns the `adId` here
      const adId = req.params.adId;
      const { start, end } = req.query;

      const stats = await analyticsService.getAnalytics(
        adId, 
        start as string, 
        end as string
      );

      return res.status(200).json({ data: stats });
    } catch(err: any) {
      return res.status(500).json({ message: err.message || 'Failed to fetch analytics' });
    }
  }
}
