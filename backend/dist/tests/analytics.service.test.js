"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const analytics_service_1 = require("../modules/analytics/analytics.service");
async function runAnalyticsServiceTest() {
    const service = new analytics_service_1.AnalyticsService();
    const repositoryStub = {
        trackInteraction: async () => ({ ok: true }),
        getAdAnalytics: async () => [
            { date: '2026-08-01', impressions: 10, clicks: 2, conversions: 1 },
            { date: '2026-08-02', impressions: 15, clicks: 3, conversions: 0 },
        ],
        getAggregatedStats: async () => ({
            impressions: 25,
            clicks: 5,
            conversions: 1,
            spend: 120,
            ctr: 20,
        }),
    };
    service.analyticsRepository = repositoryStub;
    const result = await service.getAnalytics('ad-1', '2026-08-01', '2026-08-02');
    if (!result || result.timelines.length !== 2 || result.totals.ctr !== 20) {
        throw new Error(`Unexpected analytics result: ${JSON.stringify(result)}`);
    }
    console.log('✅ Analytics service tests passed');
}
runAnalyticsServiceTest().catch((error) => {
    console.error('❌ Analytics service test failed:', error);
    process.exit(1);
});
//# sourceMappingURL=analytics.service.test.js.map