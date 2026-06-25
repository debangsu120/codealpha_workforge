import { WorkspaceRepository } from "../repositories/workspace.repository.js";
import { UserRepository } from "../repositories/user.repository.js";
import { ProjectRepository } from "../repositories/project.repository.js";
import { AppError } from "../utils/helpers.js";

export class WorkspaceService {
  constructor(
    private workspaceRepo = new WorkspaceRepository(),
    private userRepo = new UserRepository(),
    private projectRepo = new ProjectRepository(),
  ) {}

  async getWorkspaces(userId: string) {
    return this.workspaceRepo.findByMemberId(userId);
  }

  async getWorkspace(id: string) {
    const workspace = await this.workspaceRepo.findById(id);
    if (!workspace) throw new AppError("Workspace not found", 404);
    const memberCount = (workspace as any)._count?.members ?? 0;
    const projects = await this.projectRepo.findByWorkspaceId(id);
    const projectCount = projects.length;
    const mappedProjects = projects.map(p => ({
      ...p,
      taskCount: (p as any)._count?.tasks ?? 0,
      progress: 0,
      color: "#7C5CFF",
    }));
    return { ...workspace, memberCount, projectCount, projects: mappedProjects, description: "" };
  }

  async createWorkspace(data: { name: string; logoUrl?: string }, userId: string) {
    const slug = data.name.toLowerCase().replace(/\s+/g, "-") + "-" + Math.random().toString(36).slice(2, 8);
    const workspace = await this.workspaceRepo.create({ ...data, slug, ownerId: userId });
    await this.workspaceRepo.addMember(workspace.id, userId, "owner");
    return workspace;
  }

  async updateWorkspace(id: string, data: { name?: string; logoUrl?: string }) {
    const workspace = await this.workspaceRepo.findById(id);
    if (!workspace) throw new AppError("Workspace not found", 404);
    return this.workspaceRepo.update(id, data);
  }

  async deleteWorkspace(id: string) {
    const workspace = await this.workspaceRepo.findById(id);
    if (!workspace) throw new AppError("Workspace not found", 404);
    return this.workspaceRepo.delete(id);
  }

  async getMembers(workspaceId: string) {
    return this.workspaceRepo.findMembers(workspaceId);
  }

  async inviteMember(workspaceId: string, email: string, role: string = "member") {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new AppError("User not found", 404);
    const existing = await this.workspaceRepo.findMember(workspaceId, user.id);
    if (existing) throw new AppError("User is already a member", 400);
    return this.workspaceRepo.addMember(workspaceId, user.id, role);
  }

  async updateMemberRole(memberId: string, role: string) {
    return this.workspaceRepo.updateMemberRole(memberId, role);
  }

  async removeMember(memberId: string) {
    return this.workspaceRepo.removeMember(memberId);
  }
}
