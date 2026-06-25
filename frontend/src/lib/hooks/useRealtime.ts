import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { io, Socket } from "socket.io-client";

const SOCKET_URL = "http://localhost:4000";

function getSocket(): Socket | null {
  const token = localStorage.getItem("accessToken");
  if (!token) return null;
  const socket = io(SOCKET_URL, {
    auth: { token },
    autoConnect: false,
    reconnection: true,
    reconnectionAttempts: 5,
    reconnectionDelay: 1000,
    timeout: 10000,
  });
  return socket;
}

export function useRealtimeSubscription(
  _channelName: string,
  _table: string,
  queryKey: string[],
  _filter?: string,
  workspaceId?: string,
) {
  const qc = useQueryClient();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;
    socketRef.current = socket;
    socket.connect();

    socket.on("connect", () => {
      if (workspaceId) {
        socket.emit("join-workspace", workspaceId);
      }
    });

    socket.on("TASK_CREATED", () => {
      qc.invalidateQueries({ queryKey });
    });

    socket.on("TASK_UPDATED", () => {
      qc.invalidateQueries({ queryKey });
    });

    socket.on("TASK_MOVED", () => {
      qc.invalidateQueries({ queryKey });
    });

    socket.on("TASK_ASSIGNED", () => {
      qc.invalidateQueries({ queryKey });
    });

    socket.on("COMMENT_ADDED", () => {
      qc.invalidateQueries({ queryKey });
    });

    socket.on("PROJECT_UPDATED", () => {
      qc.invalidateQueries({ queryKey });
    });

    socket.on("NOTIFICATION_CREATED", () => {
      qc.invalidateQueries({ queryKey });
    });

    return () => {
      if (workspaceId && socket.connected) {
        socket.emit("leave-workspace", workspaceId);
      }
      socket.disconnect();
      socketRef.current = null;
    };
  }, [qc, workspaceId, queryKey.join(",")]);
}

export function usePresence(workspaceId: string) {
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;
    socket.connect();

    socket.on("connect", () => {
      socket.emit("join-workspace", workspaceId);
    });

    return () => {
      socket.emit("leave-workspace", workspaceId);
      socket.disconnect();
    };
  }, [workspaceId]);
}
