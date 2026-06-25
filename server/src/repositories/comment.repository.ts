import prisma from "../prisma/client.js";

export class CommentRepository {
  async findById(id: string) {
    return prisma.comment.findUnique({ where: { id } });
  }

  async findByTaskId(taskId: string) {
    return prisma.comment.findMany({
      where: { taskId },
      include: {
        user: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
      orderBy: { createdAt: "asc" },
    });
  }

  async create(data: { taskId: string; userId: string; content: string }) {
    return prisma.comment.create({
      data,
      include: {
        user: { select: { id: true, name: true, email: true, avatarUrl: true } },
      },
    });
  }

  async update(id: string, content: string) {
    return prisma.comment.update({ where: { id }, data: { content } });
  }

  async delete(id: string) {
    return prisma.comment.delete({ where: { id } });
  }
}
