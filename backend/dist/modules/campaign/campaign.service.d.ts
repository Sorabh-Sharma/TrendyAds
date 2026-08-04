import { CampaignRepository } from './campaign.repository';
import { Prisma } from '@prisma/client';
export declare class CampaignService {
    private campaignRepository;
    constructor(campaignRepository?: CampaignRepository);
    createCampaign(userId: string, data: Omit<Prisma.CampaignUncheckedCreateInput, 'userId'>): Promise<{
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
    getCampaignById(id: string, userId: string, role: string): Promise<{
        advertisements: {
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
        }[];
        user: {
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
    }>;
    getUserCampaigns(userId: string): Promise<({
        _count: {
            advertisements: number;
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
    updateCampaign(id: string, userId: string, role: string, data: Prisma.CampaignUncheckedUpdateInput): Promise<{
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
    deleteCampaign(id: string, userId: string, role: string): Promise<{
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
//# sourceMappingURL=campaign.service.d.ts.map