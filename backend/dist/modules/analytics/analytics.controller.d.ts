import { Request, Response } from 'express';
export declare class AnalyticsController {
    private getAdId;
    trackImpression(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    trackClick(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    trackConversion(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getAdAnalytics(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=analytics.controller.d.ts.map