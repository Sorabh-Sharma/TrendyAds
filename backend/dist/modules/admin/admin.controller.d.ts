import { Request, Response } from 'express';
export declare class AdminController {
    getDashboardStats(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getUsers(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getUser(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    updateUserRole(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    suspendUser(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    unsuspendUser(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getPendingAds(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    approveAd(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    rejectAd(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getPendingCampaigns(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    approveCampaign(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    rejectCampaign(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=admin.controller.d.ts.map