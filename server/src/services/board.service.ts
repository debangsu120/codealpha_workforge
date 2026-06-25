import { BoardRepository } from "../repositories/board.repository.js";
import { AppError } from "../utils/helpers.js";

const DEFAULT_COLUMNS = ["Backlog", "To Do", "In Progress", "Review", "Done"];

export class BoardService {
  constructor(private boardRepo = new BoardRepository()) {}

  async getBoard(id: string) {
    const board = await this.boardRepo.findById(id);
    if (!board) throw new AppError("Board not found", 404);
    return board;
  }

  async getBoards(projectId: string) {
    return this.boardRepo.findByProjectId(projectId);
  }

  async createBoard(data: { projectId: string; name: string }) {
    const board = await this.boardRepo.create(data);
    for (let i = 0; i < DEFAULT_COLUMNS.length; i++) {
      await this.boardRepo.createColumn({ boardId: board.id, title: DEFAULT_COLUMNS[i], position: i });
    }
    return board;
  }

  async updateBoard(id: string, data: { name?: string }) {
    const board = await this.boardRepo.findById(id);
    if (!board) throw new AppError("Board not found", 404);
    return this.boardRepo.update(id, data);
  }

  async deleteBoard(id: string) {
    const board = await this.boardRepo.findById(id);
    if (!board) throw new AppError("Board not found", 404);
    return this.boardRepo.delete(id);
  }

  async createColumn(data: { boardId: string; title: string; position: number }) {
    return this.boardRepo.createColumn(data);
  }

  async updateColumn(id: string, data: { title?: string; position?: number }) {
    return this.boardRepo.updateColumn(id, data);
  }

  async deleteColumn(id: string) {
    return this.boardRepo.deleteColumn(id);
  }
}
