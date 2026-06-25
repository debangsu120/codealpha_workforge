import { useQuery } from "@tanstack/react-query";
import {
  getDashboardMetrics,
  getVelocityTrend,
  getTaskDistribution,
  getTeamProductivity,
  getProjectProgress,
  getActivityHeatmap,
} from "../api/analytics";

export function useDashboardMetrics(workspaceId: string) {
  return useQuery({
    queryKey: ["analytics", "metrics", workspaceId],
    queryFn: () => getDashboardMetrics({ data: { workspaceId } }),
    enabled: !!workspaceId,
  });
}

export function useVelocityTrend(workspaceId: string, weeks = 12) {
  return useQuery({
    queryKey: ["analytics", "velocity", workspaceId, weeks],
    queryFn: () => getVelocityTrend({ data: { workspaceId, weeks } }),
    enabled: !!workspaceId,
  });
}

export function useTaskDistribution(workspaceId: string) {
  return useQuery({
    queryKey: ["analytics", "distribution", workspaceId],
    queryFn: () => getTaskDistribution({ data: { workspaceId } }),
    enabled: !!workspaceId,
  });
}

export function useTeamProductivity(workspaceId: string, days = 7) {
  return useQuery({
    queryKey: ["analytics", "productivity", workspaceId, days],
    queryFn: () => getTeamProductivity({ data: { workspaceId, days } }),
    enabled: !!workspaceId,
  });
}

export function useProjectProgress(workspaceId: string) {
  return useQuery({
    queryKey: ["analytics", "progress", workspaceId],
    queryFn: () => getProjectProgress({ data: { workspaceId } }),
    enabled: !!workspaceId,
  });
}

export function useActivityHeatmap(workspaceId: string, days = 7) {
  return useQuery({
    queryKey: ["analytics", "heatmap", workspaceId, days],
    queryFn: () => getActivityHeatmap({ data: { workspaceId, days } }),
    enabled: !!workspaceId,
  });
}
