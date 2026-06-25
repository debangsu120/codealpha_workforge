import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listNotifications, getUnreadCount, markRead, markAllRead } from "../api/notifications";

export function useNotifications(filter?: string) {
  return useQuery({
    queryKey: ["notifications", filter],
    queryFn: () => listNotifications({ data: { filter } }),
  });
}

export function useUnreadCount() {
  return useQuery({
    queryKey: ["notifications", "unread"],
    queryFn: () => getUnreadCount(),
  });
}

export function useMarkRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: markRead,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useMarkAllRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: markAllRead,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}
