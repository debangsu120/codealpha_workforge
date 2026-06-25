import prisma from "../src/prisma/client.js";
import bcrypt from "bcryptjs";

async function seed() {
  const passwordHash = await bcrypt.hash("Test123!", 12);

  const user = await prisma.user.upsert({
    where: { email: "alex@workforge.com" },
    update: {},
    create: {
      email: "alex@workforge.com",
      name: "Alex Morgan",
      passwordHash,
      bio: "Designer focused on building tools that get out of the way.",
    },
  });

  const workspace = await prisma.workspace.upsert({
    where: { slug: "workforge-hq" },
    update: {},
    create: {
      name: "WorkForge HQ",
      slug: "workforge-hq",
      ownerId: user.id,
    },
  });

  const existingMember = await prisma.workspaceMember.findUnique({
    where: { workspaceId_userId: { workspaceId: workspace.id, userId: user.id } },
  });
  if (!existingMember) {
    await prisma.workspaceMember.create({
      data: { workspaceId: workspace.id, userId: user.id, role: "admin" },
    });
  }

  const projectData = [
    { name: "Website Redesign", desc: "Marketing site v3 with new brand" },
    { name: "Mobile App", desc: "iOS and Android v2 launch" },
    { name: "Marketing Campaign", desc: "Q2 product launch campaign" },
  ];

  const createdProjects: any[] = [];
  for (const p of projectData) {
    const project = await prisma.project.create({
      data: {
        workspaceId: workspace.id,
        ownerId: user.id,
        name: p.name,
        description: p.desc,
        status: "active",
      },
    });
    createdProjects.push(project);
  }

  const board = await prisma.board.create({
    data: {
      projectId: createdProjects[0].id,
      name: "Kanban Board",
    },
  });

  const columnNames = ["Backlog", "To Do", "In Progress", "Review", "Done"];
  const columnColors = ["#94A3B8", "#4F8CFF", "#7C5CFF", "#F59E0B", "#22C55E"];
  const createdColumns: any[] = [];
  for (let i = 0; i < columnNames.length; i++) {
    const col = await prisma.column.create({
      data: {
        boardId: board.id,
        title: columnNames[i],
        position: i,
      },
    });
    createdColumns.push(col);
  }

  const taskData = [
    { title: "Create wireframes for pricing page", colIdx: 1, priority: "medium", status: "backlog" },
    { title: "Setup development environment", colIdx: 2, priority: "high", status: "todo" },
    { title: "Implement header component", colIdx: 2, priority: "medium", status: "in_progress" },
    { title: "User testing session", colIdx: 3, priority: "high", status: "review" },
    { title: "Final design review", colIdx: 4, priority: "low", status: "done" },
    { title: "Audit competitor onboarding", colIdx: 0, priority: "low", status: "backlog" },
  ];

  for (const t of taskData) {
    await prisma.task.create({
      data: {
        boardId: board.id,
        columnId: createdColumns[t.colIdx].id,
        workspaceId: workspace.id,
        projectId: createdProjects[0].id,
        title: t.title,
        priority: t.priority,
        status: t.status,
        createdBy: user.id,
      },
    });
  }

  console.log("Database seeded successfully!");
  console.log("  Login: alex@workforge.com");
  console.log("  Password: Test123!");
  console.log(`  Workspace: ${workspace.name}`);
  console.log(`  Projects: ${createdProjects.length}`);
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
