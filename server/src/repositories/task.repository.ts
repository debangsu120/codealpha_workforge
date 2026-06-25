import prisma from "../prisma/client.js";

export class TaskRepository {
  async findByProjectId(projectId: string, filters?: {
    status?: string;
    priority?: string;
    assigneeId?: string;
  }) {
    if (!projectId) return [];
    return prisma.task.findMany({
      where: { projectId, ...filters },
      include: {
        assignee: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async findByWorkspaceId(workspaceId: string, filters?: {
    status?: string;
    priority?: string;
    assigneeId?: string;
  }) {
    return prisma.task.findMany({
      where: { workspaceId, ...filters },
      include: {
        assignee: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id: string) {
    return prisma.task.findUnique({
      where: { id },
      include: {
        comments: {
          include: { user: { select: { id: true, name: true, email: true, avatarUrl: true } } },
          orderBy: { createdAt: "asc" },
        },
        assignee: { select: { id: true, name: true, email: true, avatarUrl: true } },
        creator: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
    });
  }

  async create(data: {
    boardId: string;
    columnId: string;
    workspaceId: string;
    projectId: string;
    title: string;
    description?: string;
    priority?: string;
    status?: string;
    dueDate?: Date;
    assigneeId?: string;
    createdBy: string;
  }) {
    return prisma.task.create({ data });
  }

  async update(id: string, data: {
    title?: string;
    description?: string;
    priority?: string;
    status?: string;
    dueDate?: Date;
    assigneeId?: string;
  }) {
    return prisma.task.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.task.delete({ where: { id } });
  }

  async moveTask(id: string, columnId: string) {
    return prisma.task.update({ where: { id }, data: { columnId } });
  }

  async assignTask(id: string, assigneeId: string) {
    return prisma.task.update({ where: { id }, data: { assigneeId } });
  }

  async reorderTasks(taskIds: string[], columnId: string) {
    await prisma.task.updateMany({
      where: { id: { in: taskIds } },
      data: { columnId },
    });
    return prisma.task.findMany({
      where: { id: { in: taskIds } },
      orderBy: { updatedAt: "asc" },
    });
  }

  async countByProjectId(projectId: string) {
    return prisma.task.count({ where: { projectId } });
  }

  async countByStatus(projectId: string, status: string) {
    return prisma.task.count({ where: { projectId, status } });
  }

  async findOverdue(projectId: string) {
    return prisma.task.findMany({
      where: {
        projectId,
        dueDate: { lt: new Date() },
        status: { not: "done" },
      },
    });
  }

  async findInDateRange(workspaceId: string, start: Date, end: Date) {
    return prisma.task.findMany({
      where: {
        workspaceId,
        createdAt: { gte: start, lte: end },
      },
      select: { createdAt: true },
    });
  }

  async countByProjectIdAndStatus(projectId: string, status: string) {
    return prisma.task.count({ where: { projectId, status } });
  }
}
