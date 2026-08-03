import { Request, Response } from 'express';
import { NotificationService } from './notification.service';

const notificationService = new NotificationService();

export class NotificationController {
  
  async getNotifications(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const data = await notificationService.fetchNotifications(userId);
      return res.status(200).json({ data });
    } catch(err: any) {
      return res.status(500).json({ message: 'Failed to fetch notifications' });
    }
  }

  async markRead(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      await notificationService.readNotification(req.params.id, userId);
      return res.status(200).json({ message: 'Notification marked as read' });
    } catch(err: any) {
      return res.status(500).json({ message: 'Failed to update notification' });
    }
  }

  async markAllRead(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      await notificationService.readAll(userId);
      return res.status(200).json({ message: 'All notifications marked as read' });
    } catch(err: any) {
      return res.status(500).json({ message: 'Failed to update notifications' });
    }
  }
}
