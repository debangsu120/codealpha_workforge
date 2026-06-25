import prisma from "../prisma/client.js";

export class WorkspaceRepository {
  async findByMemberId(userId: string) {
    return prisma.workspaceMember.findMany({
      where: { userId },
      include: { workspace: true },
    });
  }

  async findById(id: string) {
    return prisma.workspace.findUnique({
      where: { id },
      include: {
        owner: true,
        _count: { select: { members: true } },
      },
    });
  }

  async create(data: { name: string; slug: string; ownerId: string; logoUrl?: string }) {
    return prisma.workspace.create({ data });
  }

  async update(id: string, data: { name?: string; slug?: string; logoUrl?: string }) {
    return prisma.workspace.update({ where: { id }, data });
  }

  async delete(id: string) {
    return prisma.workspace.delete({ where: { id } });
  }

  async addMember(workspaceId: string, userId: string, role: string) {
    return prisma.workspaceMember.create({
      data: { workspaceId, userId, role },
    });
  }

  async removeMember(memberId: string) {
    return prisma.workspaceMember.delete({ where: { id: memberId } });
  }

  async findMember(workspaceId: string, userId: string) {
    return prisma.workspaceMember.findUnique({
      where: { workspaceId_userId: { workspaceId, userId } },
      include: { user: true },
    });
  }

  async findMembers(workspaceId: string) {
    return prisma.workspaceMember.findMany({
      where: { workspaceId },
      include: { user: true },
    });
  }

  async updateMemberRole(memberId: string, role: string) {
    return prisma.workspaceMember.update({
      where: { id: memberId },
      data: { role },
    });
  }
}
