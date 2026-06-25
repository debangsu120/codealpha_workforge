import apiClient from "./index.js";

export const listNotifications = async (opts?: { data?: { filter?: string } }) => {
  const params = opts?.data || {};
  const { data } = await apiClient.get("/notifications", { params });
  return data;
};

export const getUnreadCount = async () => {
  const { data } = await apiClient.get("/notifications/unread-count");
  return data;
};

export const markRead = async (opts: { data: { id: string } }) => {
  const { data } = await apiClient.patch(`/notifications/${opts.data.id}/read`);
  return data;
};

export const markAllRead = async () => {
  const { data } = await apiClient.patch("/notifications/read-all");
  return data;
};
