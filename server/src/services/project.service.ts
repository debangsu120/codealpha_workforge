import { ProjectRepository } from "../repositories/project.repository.js";
import { BoardRepository } from "../repositories/board.repository.js";
import { TaskRepository } from "../repositories/task.repository.js";
import { AppError } from "../utils/helpers.js";

const DEFAULT_COLUMNS = ["Backlog", "To Do", "In Progress", "Review", "Done"];

export class ProjectService {
  constructor(
    private projectRepo = new ProjectRepository(),
    private boardRepo = new BoardRepository(),
    private taskRepo = new TaskRepository(),
  ) {}

  async getProjects(workspaceId: string) {
    const projects = await this.projectRepo.findByWorkspaceId(workspaceId);
    return projects.map(p => ({
      ...p,
      taskCount: (p as any)._count?.tasks ?? 0,
      progress: 0,
      dueDate: (p as any).endDate,
      color: "#7C5CFF",
    }));
  }

  async getProject(id: string) {
    const project = await this.projectRepo.findById(id);
    if (!project) throw new AppError("Project not found", 404);
    return project;
  }

  async createProject(data: {
    workspaceId: string;
    name: string;
    description?: string;
    startDate?: Date;
    endDate?: Date;
  }, userId: string) {
    const project = await this.projectRepo.create({ ...data, ownerId: userId });
    const board = await this.boardRepo.create({ projectId: project.id, name: `${project.name} Board` });
    for (let i = 0; i < DEFAULT_COLUMNS.length; i++) {
      await this.boardRepo.createColumn({ boardId: board.id, title: DEFAULT_COLUMNS[i], position: i });
    }
    return project;
  }

  async updateProject(id: string, data: {
    name?: string;
    description?: string;
    status?: string;
    startDate?: Date;
    endDate?: Date;
  }) {
    const project = await this.projectRepo.findById(id);
    if (!project) throw new AppError("Project not found", 404);
    return this.projectRepo.update(id, data);
  }

  async deleteProject(id: string) {
    const project = await this.projectRepo.findById(id);
    if (!project) throw new AppError("Project not found", 404);
    return this.projectRepo.delete(id);
  }

  async getProjectMetrics(workspaceId: string) {
    const projects = await this.projectRepo.findByWorkspaceId(workspaceId);
    const total = projects.length;
    const active = projects.filter(p => p.status === "active").length;
    const completed = projects.filter(p => p.status === "completed").length;
    let tasks = 0;
    for (const p of projects) {
      tasks += (p as any)._count?.tasks ?? 0;
    }
    return { total, active, completed, tasks };
  }
}
