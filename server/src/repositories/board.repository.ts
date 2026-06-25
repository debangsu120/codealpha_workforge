import prisma from "../prisma/client.js";

export class BoardRepository {
  async findByProjectId(projectId: string) {
    return prisma.board.findMany({
      where: { projectId },
      include: {
        columns: {
          orderBy: { position: "asc" },
          include: { tasks: { orderBy: { createdAt: "desc" } } },
        },
      },
    });
  }

  async findById(id: string) {
    return prisma.board.findUnique({
      where: { id },
      include: {
        columns: {
          orderBy: { position: "asc" },
          include: { tasks: { orderBy: { createdAt: "desc" } } },
        },
      },
    });
  }

  async create(data: { projectId: string; name: string }) {
    return prisma.board.create({ data });
  }

  async update(id: string, data: { name?: string }) {
    return prisma.board.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.board.delete({ where: { id } });
  }

  async createColumn(data: { boardId: string; title: string; position: number }) {
    return prisma.column.create({ data });
  }

  async updateColumn(id: string, data: { title?: string; position?: number }) {
    return prisma.column.update({ where: { id }, data });
  }

  async deleteColumn(id: string) {
    return prisma.column.delete({ where: { id } });
  }
}
