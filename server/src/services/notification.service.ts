import { NotificationRepository } from "../repositories/notification.repository.js";

export class NotificationService {
  constructor(private notificationRepo = new NotificationRepository()) {}

  async getNotifications(userId: string, filter?: string) {
    return this.notificationRepo.findByUserId(userId, filter);
  }

  async getUnreadCount(userId: string) {
    return this.notificationRepo.findUnreadCount(userId);
  }

  async markAsRead(id: string) {
    return this.notificationRepo.markAsRead(id);
  }

  async markAllAsRead(userId: string) {
    return this.notificationRepo.markAllAsRead(userId);
  }

  async createNotification(data: {
    recipientId: string;
    type: string;
    title: string;
    message?: string;
  }) {
    return this.notificationRepo.create(data);
  }
}
