import { CommentRepository } from "../repositories/comment.repository.js";
import { TaskRepository } from "../repositories/task.repository.js";
import { NotificationRepository } from "../repositories/notification.repository.js";
import { AppError } from "../utils/helpers.js";

export class CommentService {
  constructor(
    private commentRepo = new CommentRepository(),
    private taskRepo = new TaskRepository(),
    private notificationRepo = new NotificationRepository(),
  ) {}

  async getComments(taskId: string) {
    return this.commentRepo.findByTaskId(taskId);
  }

  async createComment(data: { taskId: string; content: string }, userId: string) {
    const comment = await this.commentRepo.create({ ...data, userId });
    const task = await this.taskRepo.findById(data.taskId);
    if (task?.assignee && task.assignee.id !== userId) {
      await this.notificationRepo.create({
        recipientId: task.assignee.id,
        type: "new_comment",
        title: "New Comment",
        message: `New comment on "${task.title}"`,
      });
    }
    return comment;
  }

  async updateComment(id: string, content: string, userId: string) {
    const comment = await this.commentRepo.findById(id);
    if (!comment) throw new AppError("Comment not found", 404);
    if (comment.userId !== userId) throw new AppError("Unauthorized", 403);
    return this.commentRepo.update(id, content);
  }

  async deleteComment(id: string, userId: string) {
    const comment = await this.commentRepo.findById(id);
    if (!comment) throw new AppError("Comment not found", 404);
    if (comment.userId !== userId) throw new AppError("Unauthorized", 403);
    return this.commentRepo.delete(id);
  }
}
