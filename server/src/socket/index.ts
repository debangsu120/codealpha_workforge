import { Server as HttpServer } from "http";
import { Server } from "socket.io";
import { config } from "../config/index.js";
import { verifyAccessToken } from "../utils/jwt.js";

export function setupSocket(httpServer: HttpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: (origin, cb) => {
        if (!origin || config.corsOrigin.includes(origin)) return cb(null, true);
        cb(null, false);
      },
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.query.token;
    if (!token) return next(new Error("Authentication required"));
    try {
      const decoded = verifyAccessToken(token as string);
      (socket as any).userId = decoded.userId;
      next();
    } catch {
      next(new Error("Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = (socket as any).userId;
    console.log(`Socket connected: ${userId}`);

    socket.on("join-workspace", (workspaceId: string) => {
      socket.join(`workspace:${workspaceId}`);
    });

    socket.on("join-project", (projectId: string) => {
      socket.join(`project:${projectId}`);
    });

    socket.on("leave-workspace", (workspaceId: string) => {
      socket.leave(`workspace:${workspaceId}`);
    });

    socket.on("leave-project", (projectId: string) => {
      socket.leave(`project:${projectId}`);
    });

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${userId}`);
    });
  });

  return io;
}

export function getEventEmitter(io: Server) {
  return {
    taskCreated: (projectId: string, task: any) =>
      io.to(`project:${projectId}`).emit("TASK_CREATED", task),
    taskUpdated: (projectId: string, task: any) =>
      io.to(`project:${projectId}`).emit("TASK_UPDATED", task),
    taskMoved: (projectId: string, data: any) =>
      io.to(`project:${projectId}`).emit("TASK_MOVED", data),
    taskAssigned: (projectId: string, data: any) =>
      io.to(`project:${projectId}`).emit("TASK_ASSIGNED", data),
    commentAdded: (taskId: string, comment: any) =>
      io.to(`project:${taskId}`).emit("COMMENT_ADDED", comment),
    notificationCreated: (userId: string, notification: any) =>
      io.to(`user:${userId}`).emit("NOTIFICATION_CREATED", notification),
    projectUpdated: (workspaceId: string, project: any) =>
      io.to(`workspace:${workspaceId}`).emit("PROJECT_UPDATED", project),
    userOnline: (workspaceId: string, userId: string) =>
      io.to(`workspace:${workspaceId}`).emit("USER_ONLINE", userId),
    userOffline: (workspaceId: string, userId: string) =>
      io.to(`workspace:${workspaceId}`).emit("USER_OFFLINE", userId),
  };
}
