import { AnalyticsRepository } from './analytics.repository';
export declare class AnalyticsService {
    private analyticsRepository;
    constructor(analyticsRepository?: AnalyticsRepository);
    logImpression(adId: string): Promise<{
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
    logClick(adId: string): Promise<{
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
    logConversion(adId: string): Promise<{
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
    getAnalytics(adId: string, startDate?: string, endDate?: string): Promise<{
        adId: string;
        range: {
            startDate: string | null;
            endDate: string | null;
        };
        timelines: {
            id: string;
            createdAt: Date;
            advertisementId: string;
            date: Date;
            impressions: number;
            clicks: number;
            conversions: number;
            spend: number;
            ctr: number;
        }[];
        totals: {
            impressions: number;
            clicks: number;
            conversions: number;
            spend: number;
            ctr: number;
        };
    }>;
}
//# sourceMappingURL=analytics.service.d.ts.map