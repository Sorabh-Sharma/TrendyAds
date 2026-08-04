"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class AnalyticsRepository {
    async trackInteraction(advertisementId, type) {
        // Upsert today's analytics record for this ad
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const existingRecord = await database_config_1.default.analytics.findFirst({
            where: {
                advertisementId,
                date: today,
            }
        });
        if (existingRecord) {
            const updateData = {};
            if (type === 'impression')
                updateData.impressions = { increment: 1 };
            if (type === 'click')
                updateData.clicks = { increment: 1 };
            if (type === 'conversion')
                updateData.conversions = { increment: 1 };
            // Calculate new CTR
            // In a real app we'd trigger a job to update CTR later to avoid race conditions, but for simplicity we calculate on read usually,
            // or we can just let a cron job handle `ctr` recalculations based on impressions / clicks.
            return database_config_1.default.analytics.update({
                where: { id: existingRecord.id },
                data: updateData
            });
        }
        else {
            const createData = {
                advertisementId,
                date: today,
                impressions: type === 'impression' ? 1 : 0,
                clicks: type === 'click' ? 1 : 0,
                conversions: type === 'conversion' ? 1 : 0,
            };
            return database_config_1.default.analytics.create({ data: createData });
        }
    }
    async getAdAnalytics(advertisementId, startDate, endDate) {
        const whereClause = { advertisementId };
        if (startDate || endDate) {
            whereClause.date = {};
            if (startDate)
                whereClause.date.gte = startDate;
            if (endDate)
                whereClause.date.lte = endDate;
        }
        return database_config_1.default.analytics.findMany({
            where: whereClause,
            orderBy: { date: 'asc' }
        });
    }
    // Calculate aggregated stats over a period
    async getAggregatedStats(advertisementId, startDate, endDate) {
        const whereClause = { advertisementId };
        if (startDate || endDate) {
            whereClause.date = {};
            if (startDate)
                whereClause.date.gte = startDate;
            if (endDate)
                whereClause.date.lte = endDate;
        }
        const result = await database_config_1.default.analytics.aggregate({
            where: whereClause,
            _sum: {
                impressions: true,
                clicks: true,
                conversions: true,
                spend: true,
            }
        });
        const sum = result._sum;
        const impressions = sum.impressions || 0;
        const clicks = sum.clicks || 0;
        const ctr = impressions > 0 ? Number(((clicks / impressions) * 100).toFixed(2)) : 0;
        return {
            impressions,
            clicks,
            conversions: sum.conversions || 0,
            spend: sum.spend || 0,
            ctr,
        };
    }
}
exports.AnalyticsRepository = AnalyticsRepository;
//# sourceMappingURL=analytics.repository.js.map