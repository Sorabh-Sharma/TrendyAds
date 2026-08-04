import { AnalyticsRepository } from './analytics.repository';

export class AnalyticsService {
  private analyticsRepository: AnalyticsRepository;

  constructor(analyticsRepository = new AnalyticsRepository()) {
    this.analyticsRepository = analyticsRepository;
  }

  async logImpression(adId: string) {
    return this.analyticsRepository.trackInteraction(adId, 'impression');
  }

  async logClick(adId: string) {
    return this.analyticsRepository.trackInteraction(adId, 'click');
  }

  async logConversion(adId: string) {
    return this.analyticsRepository.trackInteraction(adId, 'conversion');
  }

  async getAnalytics(adId: string, startDate?: string, endDate?: string) {
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;

    if (start && Number.isNaN(start.getTime())) {
      throw new Error('Invalid start date');
    }

    if (end && Number.isNaN(end.getTime())) {
      throw new Error('Invalid end date');
    }

    const timelines = await this.analyticsRepository.getAdAnalytics(adId, start, end);
    const totals = await this.analyticsRepository.getAggregatedStats(adId, start, end);

    return {
      adId,
      range: {
        startDate: start ? start.toISOString() : null,
        endDate: end ? end.toISOString() : null,
      },
      timelines,
      totals,
    };
  }
}
