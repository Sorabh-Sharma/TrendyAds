import { AdvertisementRepository } from './advertisement.repository';
import { Prisma } from '@prisma/client';
export declare class AdvertisementService {
    private adRepository;
    constructor(adRepository?: AdvertisementRepository);
    createAd(userId: string, data: Omit<Prisma.AdvertisementUncheckedCreateInput, 'userId'>): Promise<{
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
    getAdById(id: string): Promise<{
        user: {
            email: string;
            name: string | null;
        };
        campaign: {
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
        } | null;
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
    }>;
    getAllActiveAds(): Promise<{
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
    }[]>;
    getUserAds(userId: string): Promise<{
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
    }[]>;
    updateAd(id: string, userId: string, role: string, data: Prisma.AdvertisementUncheckedUpdateInput): Promise<{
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
    deleteAd(id: string, userId: string, role: string): Promise<{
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
}
//# sourceMappingURL=advertisement.service.d.ts.map