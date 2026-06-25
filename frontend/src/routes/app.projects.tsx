import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Search, SlidersHorizontal, Plus, MoreHorizontal } from "lucide-react";
import { useProjects, useCreateProject } from "@/lib/hooks/useProjects";
import { useWorkspaceContext } from "@/lib/workspace/provider";
import { useState } from "react";
import { format } from "date-fns";

export const Route = createFileRoute("/app/projects")({
  head: () => ({ meta: [{ title: "Projects — WorkForge" }] }),
  component: Projects,
});

function Projects() {
  const navigate = useNavigate();
  const { workspaceId } = useWorkspaceContext();
  const { data: projects, isLoading } = useProjects(workspaceId);
  const createProject = useCreateProject();
  const [showNew, setShowNew] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = (projects ?? []).filter(p =>
    !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const colors = ["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B", "#06B6D4", "#EF4444"];

  const handleCreate = () => {
    if (!name.trim() || !workspaceId) return;
    createProject.mutate({ data: { workspaceId, name, description: desc } }, {
      onSuccess: () => { setName(""); setDesc(""); setShowNew(false); },
    });
  };

  return (
    <AppShell title="Projects" subtitle="All your projects in one place.">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="flex-1 flex items-center gap-2 h-10 rounded-[10px] bg-card border border-border px-3.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search projects…"
            className="flex-1 bg-transparent outline-none text-[13.5px] placeholder:text-muted-foreground"
          />
        </div>
        <button className="h-10 px-3.5 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium inline-flex items-center gap-1.5" onClick={() => setShowNew(true)}>
          <Plus className="h-3.5 w-3.5" /> New Project
        </button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20 text-muted-foreground text-[13px]">Loading projects…</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-20 text-muted-foreground text-[13px]">
              {searchQuery ? "No projects match your search." : "No projects yet. Create your first project!"}
            </div>
          )}
          {filtered.map((p, i) => (
            <button
              key={p.id}
              onClick={() => navigate({ to: "/app/boards" })}
              className="card-surface p-5 hover:bg-hover transition group text-left w-full"
            >
              <div className="flex items-start justify-between">
                <div className="h-11 w-11 rounded-[12px] grid place-items-center text-[14px] font-semibold"
                  style={{ background: (colors[i % colors.length]) + "25", color: colors[i % colors.length] }}>
                  {p.name[0]}
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition h-7 w-7 grid place-items-center rounded-md hover:bg-hover" onClick={e => e.stopPropagation()}>
                  <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
              <div className="mt-4">
                <h3 className="text-[15px] font-semibold tracking-tight">{p.name}</h3>
                <p className="text-[12.5px] text-muted-foreground mt-0.5">{p.description}</p>
              </div>
              <div className="mt-5">
                <div className="flex items-center justify-between text-[11.5px] mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-foreground font-medium">{p.progress}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${p.progress}%`, background: colors[i % colors.length] }} />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex -space-x-1.5">
                  {["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B"].map((c, j) => (
                    <div key={j} className="h-6 w-6 rounded-full border-2 border-card" style={{ background: c }} />
                  ))}
                </div>
                <div className="text-[11.5px] text-muted-foreground">
                  {p.taskCount ?? 0} tasks · {p.dueDate ? format(new Date(p.dueDate), "MMM dd") : "—"}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {showNew && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowNew(false)}>
          <div className="bg-card border border-border rounded-[14px] p-6 w-full max-w-sm mx-4" onClick={e => e.stopPropagation()}>
            <h3 className="text-[16px] font-semibold mb-4">New Project</h3>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Project name"
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-3" />
            <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description (optional)"
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-4" />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowNew(false)} className="h-9 px-4 rounded-md bg-card border border-border hover:bg-hover text-[13px]">Cancel</button>
              <button onClick={handleCreate} disabled={!name.trim() || createProject.isPending}
                className="h-9 px-4 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium disabled:opacity-50">Create</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
