import { Request, Response } from 'express';
export declare class AdvertisementController {
    create(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getMyAds(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getActiveAds(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getAd(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    update(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    delete(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=advertisement.controller.d.ts.map