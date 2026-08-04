import { Prisma } from '@prisma/client';
export declare class AuthService {
    /**
     * Register a new marketplace user
     */
    register(data: Prisma.UserCreateInput): Promise<{
        id: string;
        email: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    /**
     * Authenticate credentials and sign session tokens
     */
    login(credentials: Prisma.UserCreateInput): Promise<{
        user: {
            id: string;
            email: string;
            name: string | null;
            role: import(".prisma/client").$Enums.Role;
            isSuspended: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    /**
     * Sign a new access token using a valid refresh token structure
     */
    refresh(token: string): Promise<{
        accessToken: string;
    }>;
    /**
     * Terminate user session and clear active token
     */
    logout(userId: string): Promise<void>;
    /**
     * Find details of the active user profile
     */
    getProfile(userId: string): Promise<{
        id: string;
        email: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
//# sourceMappingURL=auth.service.d.ts.map