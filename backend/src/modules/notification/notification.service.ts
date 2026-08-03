import { NotificationRepository } from './notification.repository';
import { NotificationType } from '@prisma/client';

const notificationRepository = new NotificationRepository();

export class NotificationService {
  async sendNotification(userId: string, type: NotificationType, title: string, message: string) {
    return notificationRepository.createNotification({
      userId,
      title,
      type,
      message,
    });
  }

  async fetchNotifications(userId: string) {
    const notifications = await notificationRepository.getMyNotifications(userId);
    const unreadCount = await notificationRepository.getUnreadCount(userId);
    return { unreadCount, notifications };
  }

  async readNotification(id: string, userId: string) {
    return notificationRepository.markAsRead(id, userId);
  }

  async readAll(userId: string) {
    return notificationRepository.markAllAsRead(userId);
  }
}
