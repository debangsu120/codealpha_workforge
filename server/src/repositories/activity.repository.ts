import prisma from "../prisma/client.js";

export class ActivityRepository {
  async findByWorkspaceId(workspaceId: string, limit: number = 50) {
    return prisma.activity.findMany({
      where: { workspaceId },
      include: {
        user: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    });
  }

  async create(data: {
    workspaceId: string;
    userId: string;
    actionType: string;
    entityType: string;
    entityId: string;
    metadata?: Record<string, unknown>;
  }) {
    return prisma.activity.create({ data: data as any });
  }
}
