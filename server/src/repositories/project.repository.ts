import prisma from "../prisma/client.js";

export class ProjectRepository {
  async findByWorkspaceId(workspaceId: string) {
    return prisma.project.findMany({
      where: { workspaceId },
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { tasks: true } },
      },
    });
  }

  async findById(id: string) {
    return prisma.project.findUnique({
      where: { id },
      include: { workspace: true },
    });
  }

  async create(data: {
    workspaceId: string;
    ownerId: string;
    name: string;
    description?: string;
    status?: string;
    startDate?: Date;
    endDate?: Date;
  }) {
    return prisma.project.create({ data });
  }

  async update(id: string, data: {
    name?: string;
    description?: string;
    status?: string;
    startDate?: Date;
    endDate?: Date;
  }) {
    return prisma.project.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.project.delete({ where: { id } });
  }

  async countByWorkspaceId(workspaceId: string) {
    return prisma.project.count({ where: { workspaceId } });
  }
}
