export declare class SearchService {
    performSearch(params: any): Promise<({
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
//# sourceMappingURL=search.service.d.ts.map