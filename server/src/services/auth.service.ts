import { UserRepository } from "../repositories/user.repository.js";
import { WorkspaceRepository } from "../repositories/workspace.repository.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt.js";
import { AppError } from "../utils/helpers.js";
import bcrypt from "bcryptjs";
import { config } from "../config/index.js";

export class AuthService {
  constructor(
    private userRepo = new UserRepository(),
    private workspaceRepo = new WorkspaceRepository(),
  ) {}

  async register(data: { name: string; email: string; password: string }) {
    const existing = await this.userRepo.findByEmail(data.email);
    if (existing) throw new AppError("Email already registered", 400);
    const passwordHash = await bcrypt.hash(data.password, config.bcryptSaltRounds);
    const user = await this.userRepo.create({ name: data.name, email: data.email, passwordHash });
    const slug = data.name.toLowerCase().replace(/\s+/g, "-") + "-" + user.id.slice(0, 8);
    const workspace = await this.workspaceRepo.create({ name: `${data.name}'s Workspace`, slug, ownerId: user.id });
    await this.workspaceRepo.addMember(workspace.id, user.id, "owner");
    const accessToken = generateAccessToken({ userId: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ userId: user.id, email: user.email });
    return { user: { id: user.id, name: user.name, email: user.email }, workspace, accessToken, refreshToken };
  }

  async login(email: string, password: string) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new AppError("Invalid credentials", 401);
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new AppError("Invalid credentials", 401);
    const accessToken = generateAccessToken({ userId: user.id, email: user.email });
    const refreshToken = generateRefreshToken({ userId: user.id, email: user.email });
    return { user: { id: user.id, name: user.name, email: user.email, avatarUrl: user.avatarUrl }, accessToken, refreshToken };
  }

  async refresh(refreshToken: string) {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await this.userRepo.findById(decoded.userId);
    if (!user) throw new AppError("User not found", 404);
    const accessToken = generateAccessToken({ userId: user.id, email: user.email });
    const newRefreshToken = generateRefreshToken({ userId: user.id, email: user.email });
    return { accessToken, refreshToken: newRefreshToken };
  }

  async getMe(userId: string) {
    const user = await this.userRepo.findById(userId);
    if (!user) throw new AppError("User not found", 404);
    return user;
  }
}
