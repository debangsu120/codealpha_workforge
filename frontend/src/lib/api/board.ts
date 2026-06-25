import apiClient from "./index.js";

export const getBoard = async (opts: { data: { projectId: string } }) => {
  const { data } = await apiClient.get(`/boards/by-project/${opts.data.projectId}`);
  return data;
};

export const createColumn = async (opts: { data: { boardId: string; name: string; color?: string } }) => {
  const { data } = await apiClient.post(`/boards/${opts.data.boardId}/columns`, {
    title: opts.data.name,
  });
  return data;
};

export const updateColumn = async (opts: { data: { id: string; name?: string; color?: string; sortOrder?: number } }) => {
  const { id, name, sortOrder, ...rest } = opts.data;
  const { data } = await apiClient.patch(`/boards/columns/${id}`, {
    ...rest,
    title: name,
    position: sortOrder,
  });
  return data;
};

export const moveTask = async (opts: { data: { taskId: string; targetColumnId: string; newSortOrder: number } }) => {
  const { data } = await apiClient.patch(`/tasks/${opts.data.taskId}/move`, {
    columnId: opts.data.targetColumnId,
    sortOrder: opts.data.newSortOrder,
  });
  return data;
};
