import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card } from "./app.dashboard";
import { UserPlus, Activity, Settings2, FolderKanban, Users2, Plus } from "lucide-react";
import { useWorkspace } from "@/lib/hooks/useWorkspace";
import { useWorkspaceContext } from "@/lib/workspace/provider";
import { useCreateProject } from "@/lib/hooks/useProjects";
import { useInviteMember, useMembers } from "@/lib/hooks/useTeam";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export const Route = createFileRoute("/app/workspaces")({
  head: () => ({ meta: [{ title: "Workspaces — WorkForge" }] }),
  component: WorkspacePage,
});

const tabs = ["Overview", "Projects", "Members", "Activity", "Settings"];

function WorkspacePage() {
  const navigate = useNavigate();
  const { workspaceId } = useWorkspaceContext();
  const queryClient = useQueryClient();
  const { data: workspace, isLoading } = useWorkspace(workspaceId);
  const { data: members } = useMembers(workspaceId);
  const createProject = useCreateProject();
  const inviteMember = useInviteMember();
  const [activeTab, setActiveTab] = useState("Overview");
  const [showNewProject, setShowNewProject] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");

  const handleCreateProject = () => {
    if (!projectName.trim() || !workspaceId) return;
    createProject.mutate({ data: { workspaceId, name: projectName } }, {
      onSuccess: () => {
        setProjectName("");
        setShowNewProject(false);
        queryClient.invalidateQueries({ queryKey: ["workspaces", workspaceId] });
      },
    });
  };

  const handleInvite = () => {
    if (!inviteEmail.trim() || !workspaceId) return;
    inviteMember.mutate({ data: { workspaceId, email: inviteEmail } }, {
      onSuccess: () => {
        setInviteEmail("");
        setShowInvite(false);
      },
    });
  };

  if (isLoading || !workspace) {
    return (
      <AppShell title="Workspaces" subtitle="Loading workspace…">
        <div className="flex items-center justify-center py-20 text-muted-foreground text-[13px]">Loading workspace…</div>
      </AppShell>
    );
  }

  const activeTasks = (workspace.projects ?? []).reduce((s: number, p: any) => s + (p.taskCount ?? 0), 0);

  return (
    <AppShell title={workspace.name} subtitle={`${workspace.memberCount ?? 0} members · ${workspace.projectCount ?? 0} projects · ${activeTasks} active tasks`}>
      <div className="card-surface p-6">
        <div className="flex flex-wrap items-start gap-5">
          <div className="h-14 w-14 rounded-[14px] bg-gradient-to-br from-primary to-accent grid place-items-center text-[20px] font-semibold">
            {workspace.name[0]}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-[20px] font-semibold tracking-tight">{workspace.name}</h2>
            <p className="text-[13px] text-muted-foreground mt-1 max-w-xl">
              {workspace.description || "No description."}
            </p>
            <div className="mt-3 flex gap-4 text-[12px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Users2 className="h-3.5 w-3.5" /> {workspace.memberCount} members</span>
              <span className="inline-flex items-center gap-1.5"><FolderKanban className="h-3.5 w-3.5" /> {workspace.projectCount} projects</span>
              <span className="inline-flex items-center gap-1.5"><Activity className="h-3.5 w-3.5" /> {activeTasks} active tasks</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate({ to: "/app/settings" })} className="h-9 px-3 rounded-[10px] bg-card border border-border hover:bg-hover text-[12.5px] inline-flex items-center gap-1.5">
              <Settings2 className="h-3.5 w-3.5" /> Settings
            </button>
            <button onClick={() => setShowInvite(true)} className="h-9 px-3 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[12.5px] font-medium inline-flex items-center gap-1.5">
              <UserPlus className="h-3.5 w-3.5" /> Invite member
            </button>
          </div>
        </div>

        <div className="mt-5 flex gap-1 border-b border-border -mb-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-3.5 h-9 text-[13px] border-b-2 transition ${
                activeTab === t ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "Overview" && (
        <>
          <div className="mt-5 grid lg:grid-cols-3 gap-4">
            {[
              { l: "Total Projects", v: String(workspace.projectCount ?? 0), c: "text-primary" },
              { l: "Active Members", v: String(workspace.memberCount ?? 0), c: "text-success" },
              { l: "Avg. velocity", v: `${activeTasks > 0 ? "+" : ""}${activeTasks}`, c: "text-accent" },
            ].map((s) => (
              <div key={s.l} className="card-surface p-5">
                <div className="text-[12px] text-muted-foreground uppercase tracking-wider">{s.l}</div>
                <div className={`text-[28px] font-semibold mt-1 ${s.c}`}>{s.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <Card title="Projects" subtitle={`All projects in ${workspace.name}`} action={undefined}>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[12px] text-muted-foreground">Quick actions</span>
                <button
                  onClick={() => setShowNewProject(true)}
                  className="h-8 px-3 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[12px] font-medium inline-flex items-center gap-1.5"
                >
                  <Plus className="h-3 w-3" /> New Project
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {(workspace.projects ?? []).length === 0 && (
                  <div className="col-span-full text-[13px] text-muted-foreground py-8 text-center">No projects yet.</div>
                )}
                {(workspace.projects ?? []).map((p: any) => (
                  <button
                    key={p.id}
                    onClick={() => navigate({ to: "/app/projects" })}
                    className="rounded-[12px] bg-hover/40 border border-border p-4 hover:bg-hover transition text-left w-full"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-[10px] grid place-items-center text-[12px] font-semibold"
                        style={{ background: (p.color ?? "#7C5CFF") + "30", color: p.color ?? "#7C5CFF" }}>
                        {p.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13.5px] font-medium truncate">{p.name}</div>
                        <div className="text-[11.5px] text-muted-foreground">{p.description ?? ""}</div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-border overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${p.progress ?? 0}%`, background: p.color ?? "#7C5CFF" }} />
                      </div>
                      <span className="text-[11.5px] text-muted-foreground">{p.progress ?? 0}%</span>
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </>
      )}

      {activeTab === "Projects" && (
        <div className="mt-5 card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold">All Projects</h3>
            <button
              onClick={() => setShowNewProject(true)}
              className="h-8 px-3 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[12px] font-medium inline-flex items-center gap-1.5"
            >
              <Plus className="h-3 w-3" /> New Project
            </button>
          </div>
          {(workspace.projects ?? []).length === 0 ? (
            <div className="text-[13px] text-muted-foreground py-8 text-center">No projects yet.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(workspace.projects ?? []).map((p: any) => (
                <button
                  key={p.id}
                  onClick={() => navigate({ to: "/app/projects" })}
                  className="rounded-[12px] bg-hover/40 border border-border p-4 hover:bg-hover transition text-left w-full"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-[10px] grid place-items-center text-[12px] font-semibold"
                      style={{ background: (p.color ?? "#7C5CFF") + "30", color: p.color ?? "#7C5CFF" }}>
                      {p.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13.5px] font-medium truncate">{p.name}</div>
                      <div className="text-[11.5px] text-muted-foreground">{p.description ?? ""}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "Members" && (
        <div className="mt-5 card-surface p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-semibold">Team Members</h3>
            <button
              onClick={() => setShowInvite(true)}
              className="h-8 px-3 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[12px] font-medium inline-flex items-center gap-1.5"
            >
              <UserPlus className="h-3 w-3" /> Invite
            </button>
          </div>
          {(members ?? []).length === 0 ? (
            <div className="text-[13px] text-muted-foreground py-8 text-center">No members yet.</div>
          ) : (
            <div className="divide-y divide-border">
              {(members ?? []).map((m: any) => (
                <div key={m.id} className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-[11px] font-semibold text-white">
                      {(m.name || m.user?.name || "?").split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <div className="text-[13px] font-medium">{m.name || m.user?.name || "Unknown"}</div>
                      <div className="text-[11.5px] text-muted-foreground">{m.email || m.user?.email}</div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary/15 text-primary">{m.role}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "Activity" && (
        <div className="mt-5 card-surface p-8 text-center text-[13px] text-muted-foreground">
          Activity feed coming soon.
        </div>
      )}

      {activeTab === "Settings" && (
        <div className="mt-5 card-surface p-8 text-center">
          <button onClick={() => navigate({ to: "/app/settings" })} className="h-9 px-4 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium">
            Open Settings
          </button>
        </div>
      )}

      {showNewProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowNewProject(false)}>
          <div className="bg-card border border-border rounded-[14px] p-6 w-full max-w-sm mx-4" onClick={e => e.stopPropagation()}>
            <h3 className="text-[16px] font-semibold mb-4">New Project</h3>
            <input
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              placeholder="Project name"
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-4"
              onKeyDown={e => e.key === "Enter" && handleCreateProject()}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowNewProject(false)} className="h-9 px-4 rounded-md bg-card border border-border hover:bg-hover text-[13px]">Cancel</button>
              <button onClick={handleCreateProject} disabled={!projectName.trim() || createProject.isPending} className="h-9 px-4 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium disabled:opacity-50">Create</button>
            </div>
          </div>
        </div>
      )}

      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowInvite(false)}>
          <div className="bg-card border border-border rounded-[14px] p-6 w-full max-w-sm mx-4" onClick={e => e.stopPropagation()}>
            <h3 className="text-[16px] font-semibold mb-4">Invite Member</h3>
            <input
              value={inviteEmail}
              onChange={e => setInviteEmail(e.target.value)}
              placeholder="Email address"
              type="email"
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-4"
              onKeyDown={e => e.key === "Enter" && handleInvite()}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowInvite(false)} className="h-9 px-4 rounded-md bg-card border border-border hover:bg-hover text-[13px]">Cancel</button>
              <button onClick={handleInvite} disabled={!inviteEmail.trim() || inviteMember.isPending} className="h-9 px-4 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium disabled:opacity-50">Invite</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
