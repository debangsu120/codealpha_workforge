import apiClient from "./index.js";

export const listTasks = async (opts?: { data?: { projectId?: string; workspaceId?: string; assigneeId?: string; status?: string; priority?: string } }) => {
  const params = opts?.data || {};
  const { data } = await apiClient.get("/tasks", { params });
  return data;
};

export const getTask = async (opts: { data: { id: string } }) => {
  const { data } = await apiClient.get(`/tasks/${opts.data.id}`);
  return data;
};

export const createTask = async (opts: { data: { projectId: string; title: string; description?: string; priority?: string; assigneeId?: string; dueDate?: string; columnId?: string } }) => {
  const { data } = await apiClient.post("/tasks", opts.data);
  return data;
};

export const updateTask = async (opts: { data: { id: string; title?: string; description?: string; priority?: string; status?: string; assigneeId?: string | null; dueDate?: string | null; columnId?: string; sortOrder?: number } }) => {
  const { id, ...body } = opts.data;
  const { data } = await apiClient.patch(`/tasks/${id}`, body);
  return data;
};

export const deleteTask = async (opts: { data: { id: string } }) => {
  const { data } = await apiClient.delete(`/tasks/${opts.data.id}`);
  return data;
};

export const reorderTasks = async (opts: { data: { columnId: string; taskIds: string[] } }) => {
  const { data } = await apiClient.post("/tasks/reorder", opts.data);
  return data;
};
