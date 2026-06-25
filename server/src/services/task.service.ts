import { TaskRepository } from "../repositories/task.repository.js";
import { ActivityRepository } from "../repositories/activity.repository.js";
import { NotificationRepository } from "../repositories/notification.repository.js";
import { AppError } from "../utils/helpers.js";

export class TaskService {
  constructor(
    private taskRepo = new TaskRepository(),
    private activityRepo = new ActivityRepository(),
    private notificationRepo = new NotificationRepository(),
  ) {}

  async getTasks(projectId: string, workspaceId?: string, filters?: { status?: string; priority?: string; assigneeId?: string }) {
    if (workspaceId) return this.taskRepo.findByWorkspaceId(workspaceId, filters);
    return this.taskRepo.findByProjectId(projectId, filters);
  }

  async getTask(id: string) {
    const task = await this.taskRepo.findById(id);
    if (!task) throw new AppError("Task not found", 404);
    return task;
  }

  async createTask(data: {
    boardId: string;
    columnId: string;
    workspaceId: string;
    projectId: string;
    title: string;
    description?: string;
    priority?: string;
    status?: string;
    dueDate?: Date;
    assigneeId?: string;
  }, userId: string) {
    const task = await this.taskRepo.create({ ...data, createdBy: userId });
    await this.activityRepo.create({
      workspaceId: data.workspaceId,
      userId,
      actionType: "create",
      entityType: "task",
      entityId: task.id,
      metadata: { title: task.title },
    });
    if (data.assigneeId && data.assigneeId !== userId) {
      await this.notificationRepo.create({
        recipientId: data.assigneeId,
        type: "task_assigned",
        title: "Task Assigned",
        message: `You have been assigned to "${task.title}"`,
      });
    }
    return task;
  }

  async updateTask(id: string, data: {
    title?: string;
    description?: string;
    priority?: string;
    status?: string;
    dueDate?: Date;
    assigneeId?: string;
  }, userId: string) {
    const task = await this.taskRepo.findById(id);
    if (!task) throw new AppError("Task not found", 404);
    const updated = await this.taskRepo.update(id, data);
    const changes: string[] = [];
    if (data.status && data.status !== task.status) {
      changes.push(`status changed to ${data.status}`);
    }
    if (data.assigneeId && data.assigneeId !== task.assigneeId) {
      changes.push("assignee changed");
    }
    if (changes.length > 0) {
      await this.activityRepo.create({
        workspaceId: task.workspaceId,
        userId,
        actionType: "update",
        entityType: "task",
        entityId: id,
        metadata: { title: updated.title, changes },
      });
    }
    if (data.assigneeId && data.assigneeId !== task.assigneeId && data.assigneeId !== userId) {
      await this.notificationRepo.create({
        recipientId: data.assigneeId,
        type: "task_assigned",
        title: "Task Assigned",
        message: `You have been assigned to "${updated.title}"`,
      });
    }
    return updated;
  }

  async deleteTask(id: string) {
    const task = await this.taskRepo.findById(id);
    if (!task) throw new AppError("Task not found", 404);
    return this.taskRepo.delete(id);
  }

  async moveTask(id: string, columnId: string) {
    const task = await this.taskRepo.findById(id);
    if (!task) throw new AppError("Task not found", 404);
    return this.taskRepo.moveTask(id, columnId);
  }

  async assignTask(id: string, assigneeId: string, userId: string) {
    const task = await this.taskRepo.findById(id);
    if (!task) throw new AppError("Task not found", 404);
    const updated = await this.taskRepo.assignTask(id, assigneeId);
    if (assigneeId !== userId) {
      await this.notificationRepo.create({
        recipientId: assigneeId,
        type: "task_assigned",
        title: "Task Assigned",
        message: `You have been assigned to "${updated.title}"`,
      });
    }
    return updated;
  }

  async reorderTasks(taskIds: string[], columnId: string) {
    return this.taskRepo.reorderTasks(taskIds, columnId);
  }
}
