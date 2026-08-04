import { NotificationType } from '@prisma/client';
export declare class NotificationService {
    sendNotification(userId: string, type: NotificationType, title: string, message: string): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        type: import(".prisma/client").$Enums.NotificationType;
        userId: string;
        message: string;
        isRead: boolean;
    }>;
    fetchNotifications(userId: string): Promise<{
        unreadCount: number;
        notifications: {
            id: string;
            createdAt: Date;
            title: string;
            type: import(".prisma/client").$Enums.NotificationType;
            userId: string;
            message: string;
            isRead: boolean;
        }[];
    }>;
    readNotification(id: string, userId: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
    readAll(userId: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
}
//# sourceMappingURL=notification.service.d.ts.map