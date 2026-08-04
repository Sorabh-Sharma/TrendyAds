import { Prisma } from '@prisma/client';
export declare class CampaignRepository {
    createCampaign(data: Prisma.CampaignUncheckedCreateInput): Promise<{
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
    findById(id: string): Promise<({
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
    }) | null>;
    findByUserId(userId: string): Promise<({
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
    updateCampaign(id: string, userId: string, data: Prisma.CampaignUncheckedUpdateInput): Promise<{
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
    deleteCampaign(id: string): Promise<{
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
//# sourceMappingURL=campaign.repository.d.ts.map