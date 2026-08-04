import { Request, Response } from 'express';
export declare class UploadController {
    uploadFile(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    getMyUploads(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    attachToAd(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    delete(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=upload.controller.d.ts.map