import apiClient from "./index.js";

export const listProjects = async (opts?: { data?: { workspaceId?: string } }) => {
  const params = opts?.data || {};
  const { data } = await apiClient.get("/projects", { params });
  return data;
};

export const getProject = async (opts: { data: { id: string } }) => {
  const { data } = await apiClient.get(`/projects/${opts.data.id}`);
  return data;
};

export const createProject = async (opts: { data: { workspaceId: string; name: string; description?: string; color?: string; dueDate?: string } }) => {
  const { data } = await apiClient.post("/projects", opts.data);
  return data;
};

export const updateProject = async (opts: { data: { id: string; name?: string; description?: string; color?: string; progress?: number; dueDate?: string } }) => {
  const { id, ...body } = opts.data;
  const { data } = await apiClient.patch(`/projects/${id}`, body);
  return data;
};

export const deleteProject = async (opts: { data: { id: string } }) => {
  const { data } = await apiClient.delete(`/projects/${opts.data.id}`);
  return data;
};
