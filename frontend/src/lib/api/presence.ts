import apiClient from "./index.js";

export const updatePresence = async (opts: { data: { workspaceId: string; status: "online" | "away" | "offline" } }) => {
  const { data } = await apiClient.post(`/workspaces/${opts.data.workspaceId}/presence`, {
    status: opts.data.status,
  });
  return data;
};
