export declare class UploadService {
    processUpload(userId: string, file: Express.Multer.File): Promise<{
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
    getUserUploads(userId: string): Promise<{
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
    attachToAdvertisement(uploadId: string, advertisementId: string, userId: string, role: string): Promise<{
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
    deleteUpload(uploadId: string, userId: string, role: string): Promise<{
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
}
//# sourceMappingURL=upload.service.d.ts.map