import { useMutation } from "@tanstack/react-query";
import { updatePresence } from "../api/presence";

export function useUpdatePresence() {
  return useMutation({
    mutationFn: updatePresence,
  });
}
