import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PriorityPill } from "./app.dashboard";
import { Search, SlidersHorizontal, Plus, Zap, Layout, List, Calendar, Share2, MoreHorizontal, MessageSquare, Paperclip, X } from "lucide-react";
import { useProjects } from "@/lib/hooks/useProjects";
import { useBoard } from "@/lib/hooks/useBoard";
import { useCreateTask } from "@/lib/hooks/useTasks";
import { useWorkspaceContext } from "@/lib/workspace/provider";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

export const Route = createFileRoute("/app/boards")({
  head: () => ({ meta: [{ title: "Boards — WorkForge" }] }),
  component: Boards,
});

const priorityMap: Record<string, "High" | "Medium" | "Low"> = {
  high: "High", medium: "Medium", low: "Low",
};

function Boards() {
  const navigate = useNavigate();
  const { workspaceId } = useWorkspaceContext();
  const queryClient = useQueryClient();
  const { data: projects } = useProjects(workspaceId);
  const projectId = projects?.[0]?.id ?? "";
  const { data: boards } = useBoard(projectId);
  const createTask = useCreateTask();
  const columns = boards?.[0]?.columns ?? [];
  const totalTasks = columns?.reduce((s, c) => s + (c.tasks?.length ?? 0), 0) ?? 0;

  const [showCreateTask, setShowCreateTask] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [taskPriority, setTaskPriority] = useState("medium");
  const [searchQuery, setSearchQuery] = useState("");

  const handleCreateTask = (columnId?: string) => {
    setSelectedColumnId(columnId ?? columns?.[0]?.id ?? "");
    setTaskTitle("");
    setTaskDesc("");
    setTaskPriority("medium");
    setShowCreateTask(true);
  };

  const handleSubmitTask = () => {
    if (!taskTitle.trim() || !projectId || !selectedColumnId) return;
    createTask.mutate({
      data: {
        projectId,
        columnId: selectedColumnId,
        title: taskTitle.trim(),
        description: taskDesc.trim() || undefined,
        priority: taskPriority,
      },
    }, {
      onSuccess: () => {
        setShowCreateTask(false);
        setTaskTitle("");
        setTaskDesc("");
        queryClient.invalidateQueries({ queryKey: ["board"] });
      },
    });
  };

  const filteredColumns = columns.map(col => ({
    ...col,
    tasks: searchQuery
      ? (col.tasks ?? []).filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
      : (col.tasks ?? []),
  }));

  return (
    <AppShell title={projects?.[0]?.name ?? "Board"} subtitle={`Kanban board · ${totalTasks} tasks`} rightPanel={false}>
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <div className="flex items-center bg-card border border-border rounded-[10px] p-1">
          {[
            { l: "Board", i: Layout, a: true },
            { l: "List", i: List },
            { l: "Timeline", i: Calendar },
          ].map((v) => (
            <button key={v.l} className={`h-8 px-3 rounded-md text-[12.5px] inline-flex items-center gap-1.5 transition ${v.a ? "bg-hover text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              <v.i className="h-3.5 w-3.5" /> {v.l}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 h-10 rounded-[10px] bg-card border border-border px-3 w-64">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search tasks…"
            className="flex-1 bg-transparent outline-none text-[13px] placeholder:text-muted-foreground"
          />
        </div>
        <button className="h-10 px-3 rounded-[10px] bg-card border border-border hover:bg-hover text-[13px] inline-flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" /> Filter
        </button>
        <button className="h-10 px-3 rounded-[10px] bg-card border border-border hover:bg-hover text-[13px] inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-warning" /> Automations
        </button>
        <button className="h-10 px-3 rounded-[10px] bg-card border border-border hover:bg-hover text-[13px] inline-flex items-center gap-1.5">
          <Share2 className="h-3.5 w-3.5" /> Share
        </button>
        <button
          onClick={() => handleCreateTask()}
          className="ml-auto h-10 px-3.5 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium inline-flex items-center gap-1.5"
        >
          <Plus className="h-3.5 w-3.5" /> Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-3">
        {filteredColumns.map((col) => (
          <div key={col.id} className="bg-surface/50 border border-border rounded-[14px] p-3 min-h-[400px]">
            <div className="flex items-center gap-2 px-1 pb-3">
              <span className="h-2 w-2 rounded-full" style={{ background: ["#94A3B8","#4F8CFF","#7C5CFF","#F59E0B","#22C55E"][col.position] ?? "#94A3B8" }} />
              <h3 className="text-[13px] font-semibold">{col.title}</h3>
              <span className="text-[11px] text-muted-foreground bg-hover px-1.5 py-0.5 rounded-md">{col.tasks?.length ?? 0}</span>
              <button onClick={() => handleCreateTask(col.id)} className="ml-auto h-6 w-6 grid place-items-center rounded-md hover:bg-hover text-muted-foreground">
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-2">
              {col.tasks.map((t) => (
                <div
                  key={t.id}
                  onClick={() => navigate({ to: "/app/tasks", search: { taskId: t.id } })}
                  className="bg-card border border-border rounded-[12px] p-3.5 hover:border-primary/40 transition cursor-pointer"
                >
                  <div className="flex items-start gap-2">
                    <p className="text-[13px] flex-1 leading-snug">{t.title}</p>
                    <button className="h-5 w-5 grid place-items-center rounded text-muted-foreground hover:bg-hover" onClick={e => e.stopPropagation()}>
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                  </div>
              {(t as any).labels && Array.isArray((t as any).labels) && (t as any).labels.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">{/* labels stored as JSONB */}</div>
              )}
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex -space-x-1.5">
                      {[0, 1].map((j) => (
                        <div key={j} className="h-6 w-6 rounded-full border-2 border-card text-[9px] grid place-items-center font-semibold"
                          style={{ background: ["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B"][j] }}>
                          {["AM", "MP"][j]}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2.5 text-muted-foreground text-[11px]">
                      <PriorityPill p={priorityMap[t.priority ?? "medium"] ?? "Medium"} />
                      <span className="inline-flex items-center gap-1"><MessageSquare className="h-3 w-3" /> 0</span>
                      <span className="inline-flex items-center gap-1"><Paperclip className="h-3 w-3" /> 0</span>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={() => handleCreateTask(col.id)}
                className="w-full h-9 rounded-[10px] border border-dashed border-border text-[12px] text-muted-foreground hover:bg-hover hover:text-foreground transition inline-flex items-center justify-center gap-1.5"
              >
                <Plus className="h-3.5 w-3.5" /> Add Task
              </button>
            </div>
          </div>
        ))}
      </div>

      {showCreateTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowCreateTask(false)}>
          <div className="bg-card border border-border rounded-[14px] p-6 w-full max-w-sm mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-semibold">Create Task</h3>
              <button onClick={() => setShowCreateTask(false)} className="h-7 w-7 grid place-items-center rounded-md hover:bg-hover">
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              value={taskTitle}
              onChange={e => setTaskTitle(e.target.value)}
              placeholder="Task title"
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-3"
              autoFocus
            />
            <input
              value={taskDesc}
              onChange={e => setTaskDesc(e.target.value)}
              placeholder="Description (optional)"
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-3"
            />
            <select
              value={taskPriority}
              onChange={e => setTaskPriority(e.target.value)}
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-4"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowCreateTask(false)} className="h-9 px-4 rounded-md bg-card border border-border hover:bg-hover text-[13px]">Cancel</button>
              <button
                onClick={handleSubmitTask}
                disabled={!taskTitle.trim() || createTask.isPending}
                className="h-9 px-4 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium disabled:opacity-50"
              >
                {createTask.isPending ? "Creating…" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
