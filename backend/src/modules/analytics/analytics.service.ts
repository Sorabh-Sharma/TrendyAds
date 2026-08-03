import { AnalyticsRepository } from './analytics.repository';

const analyticsRepository = new AnalyticsRepository();

export class AnalyticsService {
  async logImpression(adId: string) {
    return analyticsRepository.trackInteraction(adId, 'impression');
  }

  async logClick(adId: string) {
    return analyticsRepository.trackInteraction(adId, 'click');
  }

  async logConversion(adId: string) {
    return analyticsRepository.trackInteraction(adId, 'conversion');
  }

  async getAnalytics(adId: string, startDate?: string, endDate?: string) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;
    
    const timelines = await analyticsRepository.getAdAnalytics(adId, start, end);
    const totals = await analyticsRepository.getAggregatedStats(adId);

    return { timelines, totals };
  }
}
