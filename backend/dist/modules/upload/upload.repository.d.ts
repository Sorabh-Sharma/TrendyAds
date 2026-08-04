import { Prisma } from '@prisma/client';
export declare class UploadRepository {
    saveUploadRecord(data: Prisma.UploadUncheckedCreateInput): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        url: string;
        publicId: string;
        resourceType: string;
        format: string | null;
        bytes: number | null;
        advertisementId: string | null;
    }>;
    getUploadsByUser(userId: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        url: string;
        publicId: string;
        resourceType: string;
        format: string | null;
        bytes: number | null;
        advertisementId: string | null;
    }[]>;
    setAdvertisementId(id: string, advertisementId: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        url: string;
        publicId: string;
        resourceType: string;
        format: string | null;
        bytes: number | null;
        advertisementId: string | null;
    }>;
    deleteUploadRecord(id: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        url: string;
        publicId: string;
        resourceType: string;
        format: string | null;
        bytes: number | null;
        advertisementId: string | null;
    }>;
    findById(id: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        url: string;
        publicId: string;
        resourceType: string;
        format: string | null;
        bytes: number | null;
        advertisementId: string | null;
    } | null>;
}
//# sourceMappingURL=upload.repository.d.ts.map