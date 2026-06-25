import { ProjectRepository } from "../repositories/project.repository.js";
import { TaskRepository } from "../repositories/task.repository.js";
import { WorkspaceRepository } from "../repositories/workspace.repository.js";
import { AppError } from "../utils/helpers.js";

export class AnalyticsService {
  constructor(
    private projectRepo = new ProjectRepository(),
    private taskRepo = new TaskRepository(),
    private workspaceRepo = new WorkspaceRepository(),
  ) {}

  async getWorkspaceAnalytics(workspaceId: string) {
    const projects = await this.projectRepo.findByWorkspaceId(workspaceId);
    const totalProjects = projects.length;
    const activeProjects = projects.filter(p => p.status === "active").length;
    const completedProjects = projects.filter(p => p.status === "completed").length;
    let totalTasks = 0;
    let completedTasks = 0;
    let inProgress = 0;
    let overdueTasks = 0;
    for (const project of projects) {
      totalTasks += await this.taskRepo.countByProjectId(project.id);
      completedTasks += await this.taskRepo.countByStatus(project.id, "done");
      inProgress += await this.taskRepo.countByStatus(project.id, "in_progress");
      const overdue = await this.taskRepo.findOverdue(project.id);
      overdueTasks += overdue.length;
    }
    const workspace = await this.workspaceRepo.findById(workspaceId);
    return {
      totalProjects,
      activeProjects,
      completedProjects,
      tasksAssigned: totalTasks,
      completed: completedTasks,
      inProgress,
      overdue: overdueTasks,
      memberCount: (workspace as any)?._count?.members ?? 0,
    };
  }

  async getProjectAnalytics(projectId: string) {
    const project = await this.projectRepo.findById(projectId);
    if (!project) throw new AppError("Project not found", 404);
    const totalTasks = await this.taskRepo.countByProjectId(projectId);
    const todoTasks = await this.taskRepo.countByStatus(projectId, "todo");
    const inProgressTasks = await this.taskRepo.countByStatus(projectId, "in_progress");
    const doneTasks = await this.taskRepo.countByStatus(projectId, "done");
    const overdue = await this.taskRepo.findOverdue(projectId);
    return {
      totalTasks,
      taskDistribution: { todo: todoTasks, inProgress: inProgressTasks, done: doneTasks },
      completionRate: totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0,
      overdueCount: overdue.length,
    };
  }

  async getVelocity(workspaceId: string, weeks: number = 4) {
    const projects = await this.projectRepo.findByWorkspaceId(workspaceId);
    const now = new Date();
    const velocityData = [];
    for (let w = 0; w < weeks; w++) {
      const weekStart = new Date(now.getTime() - (w + 1) * 7 * 24 * 60 * 60 * 1000);
      const weekEnd = new Date(now.getTime() - w * 7 * 24 * 60 * 60 * 1000);
      let completed = 0;
      let planned = 0;
      for (const project of projects) {
        completed += await this.taskRepo.countByStatus(project.id, "done");
        planned += await this.taskRepo.countByProjectId(project.id);
      }
      velocityData.push({
        week: weekStart.toISOString().slice(0, 10),
        completed,
        planned,
      });
    }
    return velocityData;
  }

  async getDistribution(workspaceId: string) {
    const projects = await this.projectRepo.findByWorkspaceId(workspaceId);
    const colors = ["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B", "#06B6D4", "#EF4444", "#8B5CF6", "#EC4899"];
    const raw: { name: string; count: number }[] = [];
    let total = 0;
    for (const p of projects) {
      const count = await this.taskRepo.countByProjectId(p.id);
      raw.push({ name: p.name, count });
      total += count;
    }
    return raw.map((r, i) => ({
      department: r.name,
      value: total > 0 ? Math.round((r.count / total) * 100) : 0,
      color: colors[i % colors.length],
    }));
  }

  async getProductivity(workspaceId: string, days: number = 7) {
    const projects = await this.projectRepo.findByWorkspaceId(workspaceId);
    const now = new Date();
    const productivity = [];
    for (let d = 0; d < days; d++) {
      const dayStart = new Date(now.getTime() - (d + 1) * 24 * 60 * 60 * 1000);
      let completed = 0;
      for (const project of projects) {
        completed += await this.taskRepo.countByStatus(project.id, "done");
      }
      productivity.push({
        d: dayStart.toISOString().slice(0, 10),
        v: completed,
      });
    }
    return productivity;
  }

  async getProgress(workspaceId: string) {
    const projects = await this.projectRepo.findByWorkspaceId(workspaceId);
    const colors = ["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B", "#06B6D4", "#EF4444", "#8B5CF6", "#EC4899"];
    const result = [];
    for (let i = 0; i < projects.length; i++) {
      const p = projects[i];
      const total = await this.taskRepo.countByProjectId(p.id);
      const done = await this.taskRepo.countByStatus(p.id, "done");
      const progress = total > 0 ? Math.round((done / total) * 100) : 0;
      result.push({
        project: p.name,
        progress,
        color: colors[i % colors.length],
      });
    }
    return result;
  }

  async getHeatmap(workspaceId: string, days: number = 7) {
    const now = new Date();
    const start = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
    const tasks = await this.taskRepo.findInDateRange(workspaceId, start, now);
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const grid: Record<string, number[]> = {};
    for (const day of dayNames) {
      grid[day] = new Array(24).fill(0);
    }
    for (const t of tasks) {
      const d = new Date(t.createdAt);
      const day = dayNames[d.getDay()];
      const hour = d.getHours();
      grid[day][hour] = (grid[day][hour] || 0) + 1;
    }
    const result: { day: string; hour: number; intensity: number }[] = [];
    const maxVal = Math.max(1, ...Object.values(grid).flat());
    for (const day of dayNames) {
      for (let hour = 0; hour < 24; hour++) {
        result.push({
          day,
          hour,
          intensity: Math.round((grid[day][hour] / maxVal) * 100),
        });
      }
    }
    return result;
  }
}
