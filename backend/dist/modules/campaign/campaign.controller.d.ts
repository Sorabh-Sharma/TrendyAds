import { Request, Response } from 'express';
export declare class CampaignController {
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getMyCampaigns(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getCampaign(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    update(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    delete(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=campaign.controller.d.ts.map