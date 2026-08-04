"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class NotificationRepository {
    async createNotification(data) {
        return database_config_1.default.notification.create({ data });
    }
    async getMyNotifications(userId, limit = 20) {
        return database_config_1.default.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }
    async markAsRead(id, userId) {
        return database_config_1.default.notification.updateMany({
            where: { id, userId },
            data: { isRead: true }
        });
    }
    async markAllAsRead(userId) {
        return database_config_1.default.notification.updateMany({
            where: { userId, isRead: false },
            data: { isRead: true }
        });
    }
    async getUnreadCount(userId) {
        return database_config_1.default.notification.count({
            where: { userId, isRead: false }
        });
    }
}
exports.NotificationRepository = NotificationRepository;
//# sourceMappingURL=notification.repository.js.map