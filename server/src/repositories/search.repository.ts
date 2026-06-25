import prisma from "../prisma/client.js";

export class SearchRepository {
  async search(query: string, userId: string) {
    const [projects, tasks, members] = await Promise.all([
      prisma.project.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } },
          ],
        },
        take: 5,
        select: { id: true, name: true, status: true, workspaceId: true },
      }),
      prisma.task.findMany({
        where: {
          OR: [
            { title: { contains: query, mode: "insensitive" } },
            { description: { contains: query, mode: "insensitive" } },
          ],
        },
        take: 5,
        select: { id: true, title: true, status: true, projectId: true },
      }),
      prisma.user.findMany({
        where: {
          OR: [
            { name: { contains: query, mode: "insensitive" } },
            { email: { contains: query, mode: "insensitive" } },
          ],
        },
        take: 5,
        select: { id: true, name: true, email: true, avatarUrl: true },
      }),
    ]);

    return {
      projects: projects.map(p => ({ id: p.id, title: p.name, subtitle: p.status, type: "project" })),
      tasks: tasks.map(t => ({ id: t.id, title: t.title, subtitle: t.status, type: "task" })),
      users: members.map(u => ({ id: u.id, title: u.name || u.email, subtitle: u.email, type: "user" })),
    };
  }
}
