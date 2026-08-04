import { Prisma } from '@prisma/client';
export declare class NotificationRepository {
    createNotification(data: Prisma.NotificationUncheckedCreateInput): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        type: import(".prisma/client").$Enums.NotificationType;
        userId: string;
        message: string;
        isRead: boolean;
    }>;
    getMyNotifications(userId: string, limit?: number): Promise<{
        id: string;
        createdAt: Date;
        title: string;
        type: import(".prisma/client").$Enums.NotificationType;
        userId: string;
        message: string;
        isRead: boolean;
    }[]>;
    markAsRead(id: string, userId: string): Promise<Prisma.BatchPayload>;
    markAllAsRead(userId: string): Promise<Prisma.BatchPayload>;
    getUnreadCount(userId: string): Promise<number>;
}
//# sourceMappingURL=notification.repository.d.ts.map