"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsController = void 0;
const analytics_service_1 = require("./analytics.service");
const analyticsService = new analytics_service_1.AnalyticsService();
class AnalyticsController {
    getAdId(req) {
        const adId = req.body?.adId || req.params?.adId;
        if (typeof adId !== 'string' || !adId.trim()) {
            throw new Error('Missing adId');
        }
        return adId;
    }
    async trackImpression(req, res) {
        try {
            const adId = this.getAdId(req);
            await analyticsService.logImpression(adId);
            return res.status(200).json({ message: 'Impression tracked' });
        }
        catch (err) {
            return res.status(400).json({ message: err.message || 'Failed to track' });
        }
    }
    async trackClick(req, res) {
        try {
            const adId = this.getAdId(req);
            await analyticsService.logClick(adId);
            return res.status(200).json({ message: 'Click tracked' });
        }
        catch (err) {
            return res.status(400).json({ message: err.message || 'Failed to track' });
        }
    }
    async trackConversion(req, res) {
        try {
            const adId = this.getAdId(req);
            await analyticsService.logConversion(adId);
            return res.status(200).json({ message: 'Conversion tracked' });
        }
        catch (err) {
            return res.status(400).json({ message: err.message || 'Failed to track' });
        }
    }
    async getAdAnalytics(req, res) {
        try {
            const adId = this.getAdId(req);
            const { start, end } = req.query;
            if (start && typeof start !== 'string') {
                throw new Error('Invalid start date');
            }
            if (end && typeof end !== 'string') {
                throw new Error('Invalid end date');
            }
            const stats = await analyticsService.getAnalytics(adId, start, end);
            return res.status(200).json({ data: stats });
        }
        catch (err) {
            return res.status(400).json({ message: err.message || 'Failed to fetch analytics' });
        }
    }
}
exports.AnalyticsController = AnalyticsController;
//# sourceMappingURL=analytics.controller.js.map