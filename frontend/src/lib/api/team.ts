import apiClient from "./index.js";

export const listMembers = async (opts: { data: { workspaceId: string } }) => {
  const { data } = await apiClient.get(`/workspaces/${opts.data.workspaceId}/members`);
  return data;
};

export const inviteMember = async (opts: { data: { workspaceId: string; email: string; role?: string } }) => {
  const { data } = await apiClient.post(`/workspaces/${opts.data.workspaceId}/invite`, opts.data);
  return data;
};

export const updateMemberRole = async (opts: { data: { memberId: string; role: string } }) => {
  const { data } = await apiClient.patch(`/workspaces/members/${opts.data.memberId}`, { role: opts.data.role });
  return data;
};

export const removeMember = async (opts: { data: { memberId: string } }) => {
  const { data } = await apiClient.delete(`/workspaces/members/${opts.data.memberId}`);
  return data;
};
