import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listComments, createComment } from "../api/comments";

export function useComments(taskId: string) {
  return useQuery({
    queryKey: ["comments", taskId],
    queryFn: () => listComments({ data: { taskId } }),
    enabled: !!taskId,
  });
}

export function useCreateComment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createComment,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments"] }),
  });
}
