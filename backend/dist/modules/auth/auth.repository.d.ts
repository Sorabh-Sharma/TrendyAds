import { Prisma } from '@prisma/client';
export declare class AuthRepository {
    /**
     * Find a user by their registered email address
     */
    findByEmail(email: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    /**
     * Find a user by their primary unique identifier
     */
    findById(id: string): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    /**
     * Create a new user record in the database
     */
    createUser(data: Prisma.UserCreateInput): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    /**
     * Save / update the user's active session refresh token
     */
    updateRefreshToken(userId: string, refreshToken: string | null): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        refreshToken: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
//# sourceMappingURL=auth.repository.d.ts.map