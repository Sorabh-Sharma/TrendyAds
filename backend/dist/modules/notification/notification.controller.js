"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationController = void 0;
const notification_service_1 = require("./notification.service");
const notificationService = new notification_service_1.NotificationService();
class NotificationController {
    async getNotifications(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const data = await notificationService.fetchNotifications(userId);
            return res.status(200).json({ data });
        }
        catch (err) {
            return res.status(500).json({ message: 'Failed to fetch notifications' });
        }
    }
    async markRead(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            await notificationService.readNotification(req.params.id, userId);
            return res.status(200).json({ message: 'Notification marked as read' });
        }
        catch (err) {
            return res.status(500).json({ message: 'Failed to update notification' });
        }
    }
    async markAllRead(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            await notificationService.readAll(userId);
            return res.status(200).json({ message: 'All notifications marked as read' });
        }
        catch (err) {
            return res.status(500).json({ message: 'Failed to update notifications' });
        }
    }
}
exports.NotificationController = NotificationController;
//# sourceMappingURL=notification.controller.js.map