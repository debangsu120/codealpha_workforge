import apiClient from "./index.js";

export const listComments = async (opts: { data: { taskId: string } }) => {
  const { data } = await apiClient.get(`/comments/task/${opts.data.taskId}`);
  return data;
};

export const createComment = async (opts: { data: { taskId: string; body: string } }) => {
  const { data } = await apiClient.post("/comments", { taskId: opts.data.taskId, content: opts.data.body, body: opts.data.body });
  return data;
};
