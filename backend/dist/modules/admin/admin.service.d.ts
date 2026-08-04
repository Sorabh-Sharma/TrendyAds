import { AdminRepository } from './admin.repository';
import { Role } from '@prisma/client';
export declare class AdminService {
    private adminRepository;
    constructor(adminRepository?: AdminRepository);
    getDashboardStats(): Promise<{
        users: number;
        advertisements: number;
        campaigns: number;
        pendingAds: number;
        pendingCampaigns: number;
    }>;
    getUsers(): Promise<{
        id: string;
        email: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    getUserById(id: string): Promise<{
        id: string;
        email: string;
        name: string | null;
        role: import(".prisma/client").$Enums.Role;
        isSuspended: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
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
    getPendingAds(): Promise<({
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
    approveAd(id: string): Promise<{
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
    rejectAd(id: string): Promise<{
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
    getPendingCampaigns(): Promise<({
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
    approveCampaign(id: string): Promise<{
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
    rejectCampaign(id: string): Promise<{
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
    private getAdById;
    private getCampaignById;
}
//# sourceMappingURL=admin.service.d.ts.map