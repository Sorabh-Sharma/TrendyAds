"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
const notification_repository_1 = require("./notification.repository");
const notificationRepository = new notification_repository_1.NotificationRepository();
class NotificationService {
    async sendNotification(userId, type, title, message) {
        return notificationRepository.createNotification({
            userId,
            title,
            type,
            message,
        });
    }
    async fetchNotifications(userId) {
        const notifications = await notificationRepository.getMyNotifications(userId);
        const unreadCount = await notificationRepository.getUnreadCount(userId);
        return { unreadCount, notifications };
    }
    async readNotification(id, userId) {
        return notificationRepository.markAsRead(id, userId);
    }
    async readAll(userId) {
        return notificationRepository.markAllAsRead(userId);
    }
}
exports.NotificationService = NotificationService;
//# sourceMappingURL=notification.service.js.map