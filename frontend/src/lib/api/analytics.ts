import apiClient from "./index.js";

export const getDashboardMetrics = async (opts: { data: { workspaceId: string } }) => {
  const { data } = await apiClient.get(`/analytics/workspace/${opts.data.workspaceId}`);
  return data;
};

export const getVelocityTrend = async (opts: { data: { workspaceId: string; weeks?: number } }) => {
  const { data } = await apiClient.get(`/analytics/workspace/${opts.data.workspaceId}/velocity`, {
    params: { weeks: opts.data.weeks },
  });
  return data;
};

export const getTaskDistribution = async (opts: { data: { workspaceId: string } }) => {
  const { data } = await apiClient.get(`/analytics/workspace/${opts.data.workspaceId}/distribution`);
  return data;
};

export const getTeamProductivity = async (opts: { data: { workspaceId: string; days?: number } }) => {
  const { data } = await apiClient.get(`/analytics/workspace/${opts.data.workspaceId}/productivity`, {
    params: { days: opts.data.days },
  });
  return data;
};

export const getProjectProgress = async (opts: { data: { workspaceId: string } }) => {
  const { data } = await apiClient.get(`/analytics/workspace/${opts.data.workspaceId}/progress`);
  return data;
};

export const getActivityHeatmap = async (opts: { data: { workspaceId: string; days?: number } }) => {
  const { data } = await apiClient.get(`/analytics/workspace/${opts.data.workspaceId}/heatmap`, {
    params: { days: opts.data.days },
  });
  return data;
};
