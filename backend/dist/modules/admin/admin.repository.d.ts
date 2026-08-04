import { AdStatus, CampaignStatus, Role } from '@prisma/client';
export declare class AdminRepository {
    getDashboardStats(): Promise<{
        users: number;
        advertisements: number;
        campaigns: number;
        pendingAds: number;
        pendingCampaigns: number;
    }>;
    listUsers(): Promise<{
        id: string;
        email: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findUserById(id: string): Promise<{
        id: string;
        email: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    updateUserRole(id: string, role: Role): Promise<{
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
    suspendUser(id: string): Promise<{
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
    unsuspendUser(id: string): Promise<{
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
    listAdsByStatus(status: AdStatus): Promise<({
        user: {
            id: string;
            email: string;
            name: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        type: import(".prisma/client").$Enums.AdType;
        status: import(".prisma/client").$Enums.AdStatus;
        mediaUrl: string | null;
        targetUrl: string | null;
        tags: string[];
        budget: number | null;
        campaignId: string | null;
        userId: string;
    })[]>;
    findAdById(id: string): Promise<({
        user: {
            id: string;
            email: string;
            name: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        type: import(".prisma/client").$Enums.AdType;
        status: import(".prisma/client").$Enums.AdStatus;
        mediaUrl: string | null;
        targetUrl: string | null;
        tags: string[];
        budget: number | null;
        campaignId: string | null;
        userId: string;
    }) | null>;
    updateAdStatus(id: string, status: AdStatus): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        type: import(".prisma/client").$Enums.AdType;
        status: import(".prisma/client").$Enums.AdStatus;
        mediaUrl: string | null;
        targetUrl: string | null;
        tags: string[];
        budget: number | null;
        campaignId: string | null;
        userId: string;
    }>;
    listCampaignsByStatus(status: CampaignStatus): Promise<({
        user: {
            id: string;
            email: string;
            name: string | null;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        status: import(".prisma/client").$Enums.CampaignStatus;
        budget: number;
        userId: string;
        startDate: Date | null;
        endDate: Date | null;
    })[]>;
    findCampaignById(id: string): Promise<({
        user: {
            id: string;
            email: string;
            name: string | null;
        };
    } & {
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        status: import(".prisma/client").$Enums.CampaignStatus;
        budget: number;
        userId: string;
        startDate: Date | null;
        endDate: Date | null;
    }) | null>;
    updateCampaignStatus(id: string, status: CampaignStatus): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        status: import(".prisma/client").$Enums.CampaignStatus;
        budget: number;
        userId: string;
        startDate: Date | null;
        endDate: Date | null;
    }>;
}
//# sourceMappingURL=admin.repository.d.ts.map