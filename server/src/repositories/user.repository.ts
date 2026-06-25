import prisma from "../prisma/client.js";

export class UserRepository {
  async findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }

  async findById(id: string) {
    return prisma.user.findUnique({ where: { id } });
  }

  async create(data: { name: string; email: string; passwordHash: string; avatarUrl?: string; bio?: string }) {
    return prisma.user.create({ data });
  }

  async update(id: string, data: { name?: string; avatarUrl?: string; bio?: string }) {
    return prisma.user.update({ where: { id }, data });
  }
}
