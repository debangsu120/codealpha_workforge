import { createContext, useContext, useState, type ReactNode } from "react";
import { useWorkspaces } from "../hooks/useWorkspace";

type WorkspaceContextType = {
  workspaceId: string;
  setWorkspaceId: (id: string) => void;
  workspaces: { id: string; name: string; role: string }[];
  loading: boolean;
};

const WorkspaceContext = createContext<WorkspaceContextType>({
  workspaceId: "",
  setWorkspaceId: () => {},
  workspaces: [],
  loading: true,
});

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const { data: memberships, isLoading } = useWorkspaces();
  const [workspaceId, setWorkspaceId] = useState("");

  const workspaces = (memberships ?? []).map((m: any) => ({
    id: m.workspace?.id ?? m.workspaceId ?? "",
    name: m.workspace?.name ?? "",
    role: m.role ?? "member",
  }));

  const currentId = workspaceId || workspaces?.[0]?.id || "";

  return (
    <WorkspaceContext.Provider
      value={{
        workspaceId: currentId,
        setWorkspaceId,
        workspaces,
        loading: isLoading,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspaceContext() {
  return useContext(WorkspaceContext);
}
