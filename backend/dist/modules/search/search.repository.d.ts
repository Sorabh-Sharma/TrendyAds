export declare class SearchRepository {
    searchAdvertisements(options: {
        query?: string;
        type?: string;
        status?: string;
        tags?: string[];
    }): Promise<({
        user: {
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
}
//# sourceMappingURL=search.repository.d.ts.map