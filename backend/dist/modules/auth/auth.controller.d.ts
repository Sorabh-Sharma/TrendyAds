import { Request, Response } from 'express';
export declare class AuthController {
    /**
     * Handle user signup requests
     */
    register(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Handle user login requests
     */
    login(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Handle session refreshing using refresh token
     */
    refresh(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Handle user logout and session purging
     */
    logout(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
    /**
     * Retrieve currently signed in profile
     */
    me(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
}
//# sourceMappingURL=auth.controller.d.ts.map