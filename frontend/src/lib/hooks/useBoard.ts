import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBoard, createColumn, updateColumn, moveTask } from "../api/board";

export function useBoard(projectId: string) {
  return useQuery({
    queryKey: ["board", projectId],
    queryFn: () => getBoard({ data: { projectId } }),
    enabled: !!projectId,
  });
}

export function useCreateColumn() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createColumn,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["board"] }),
  });
}

export function useUpdateColumn() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateColumn,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["board"] }),
  });
}

export function useMoveTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: moveTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["board"] }),
  });
}
