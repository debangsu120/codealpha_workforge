import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listTasks, getTask, createTask, updateTask, deleteTask, reorderTasks } from "../api/tasks";

export function useTasks(filters?: { projectId?: string; workspaceId?: string; assigneeId?: string; status?: string; priority?: string }) {
  return useQuery({
    queryKey: ["tasks", filters],
    queryFn: () => listTasks({ data: filters }),
  });
}

export function useTask(id: string) {
  return useQuery({
    queryKey: ["tasks", id],
    queryFn: () => getTask({ data: { id } }),
    enabled: !!id,
  });
}

export function useCreateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

export function useUpdateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

export function useDeleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
}

export function useReorderTasks() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: reorderTasks,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  });
}
