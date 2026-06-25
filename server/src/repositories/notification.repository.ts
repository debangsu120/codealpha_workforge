import prisma from "../prisma/client.js";

export class NotificationRepository {
  async findByUserId(userId: string, type?: string) {
    return prisma.notification.findMany({
      where: { recipientId: userId, ...(type && type !== "all" ? { type } : {}) },
      orderBy: { createdAt: "desc" },
    });
  }

  async findUnreadCount(userId: string) {
    return prisma.notification.count({
      where: { recipientId: userId, isRead: false },
    });
  }

  async create(data: {
    recipientId: string;
    type: string;
    title: string;
    message?: string;
  }) {
    return prisma.notification.create({ data });
  }

  async markAsRead(id: string) {
    return prisma.notification.update({
      where: { id },
      data: { isRead: true },
    });
  }

  async markAllAsRead(userId: string) {
    await prisma.notification.updateMany({
      where: { recipientId: userId, isRead: false },
      data: { isRead: true },
    });
  }
}
