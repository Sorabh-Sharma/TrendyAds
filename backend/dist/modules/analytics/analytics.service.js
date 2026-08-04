"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const analytics_repository_1 = require("./analytics.repository");
class AnalyticsService {
    constructor(analyticsRepository = new analytics_repository_1.AnalyticsRepository()) {
        this.analyticsRepository = analyticsRepository;
    }
    async logImpression(adId) {
        return this.analyticsRepository.trackInteraction(adId, 'impression');
    }
    async logClick(adId) {
        return this.analyticsRepository.trackInteraction(adId, 'click');
    }
    async logConversion(adId) {
        return this.analyticsRepository.trackInteraction(adId, 'conversion');
    }
    async getAnalytics(adId, startDate, endDate) {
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
exports.AnalyticsService = AnalyticsService;
//# sourceMappingURL=analytics.service.js.map