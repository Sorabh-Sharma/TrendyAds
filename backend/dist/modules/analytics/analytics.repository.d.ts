export declare class AnalyticsRepository {
    trackInteraction(advertisementId: string, type: 'impression' | 'click' | 'conversion'): Promise<{
        id: string;
        createdAt: Date;
        advertisementId: string;
        date: Date;
        impressions: number;
        clicks: number;
        conversions: number;
        spend: number;
        ctr: number;
    }>;
    getAdAnalytics(advertisementId: string, startDate?: Date, endDate?: Date): Promise<{
        id: string;
        createdAt: Date;
        advertisementId: string;
        date: Date;
        impressions: number;
        clicks: number;
        conversions: number;
        spend: number;
        ctr: number;
    }[]>;
    getAggregatedStats(advertisementId: string, startDate?: Date, endDate?: Date): Promise<{
        impressions: number;
        clicks: number;
        conversions: number;
        spend: number;
        ctr: number;
    }>;
}
//# sourceMappingURL=analytics.repository.d.ts.map