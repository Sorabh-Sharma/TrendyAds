import { Request, Response } from 'express';
export declare class NotificationController {
    getNotifications(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    markRead(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    markAllRead(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=notification.controller.d.ts.map