import apiClient from "./index.js";

export const listWorkspaces = async (opts?: { data?: unknown }) => {
  const { data } = await apiClient.get("/workspaces");
  return data;
};

export const getWorkspace = async (opts: { data: { id: string } }) => {
  const { data } = await apiClient.get(`/workspaces/${opts.data.id}`);
  return data;
};

export const createWorkspace = async (opts: { data: { name: string; description?: string } }) => {
  const { data } = await apiClient.post("/workspaces", opts.data);
  return data;
};

export const updateWorkspace = async (opts: { data: { id: string; name?: string; description?: string } }) => {
  const { id, ...body } = opts.data;
  const { data } = await apiClient.patch(`/workspaces/${id}`, body);
  return data;
};

export const deleteWorkspace = async (opts: { data: { id: string } }) => {
  const { data } = await apiClient.delete(`/workspaces/${opts.data.id}`);
  return data;
};
