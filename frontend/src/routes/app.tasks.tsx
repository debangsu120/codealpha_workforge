import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, PriorityPill, StatusPill } from "./app.dashboard";
import { ArrowLeft, Send, Paperclip, MoreHorizontal, Calendar, Tag, Users, Activity, ChevronRight } from "lucide-react";
import { useTask, useTasks } from "@/lib/hooks/useTasks";
import { useComments, useCreateComment } from "@/lib/hooks/useComments";
import { useWorkspaceContext } from "@/lib/workspace/provider";
import { useProjects } from "@/lib/hooks/useProjects";
import { useState, useRef } from "react";
import { z } from "zod";
import { format } from "date-fns";

const taskSearchSchema = z.object({
  taskId: z.string().optional(),
});

export const Route = createFileRoute("/app/tasks")({
  validateSearch: taskSearchSchema,
  head: () => ({ meta: [{ title: "Tasks — WorkForge" }] }),
  component: TaskDetails,
});

const initials = (name: string) =>
  name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

const priorityLabel = (p: string | null): "High" | "Medium" | "Low" => {
  const map: Record<string, "High" | "Medium" | "Low"> = { high: "High", medium: "Medium", low: "Low" };
  return map[p ?? "medium"] ?? "Medium";
};

const statusLabel = (s: string | null): string => {
  const map: Record<string, string> = {
    todo: "To Do", in_progress: "In Progress", done: "Done", review: "Review", backlog: "Backlog",
  };
  return map[s ?? "todo"] ?? "To Do";
};

function TaskDetails() {
  const navigate = useNavigate();
  const { workspaceId } = useWorkspaceContext();
  const { data: projects } = useProjects(workspaceId);
  const projectId = projects?.[0]?.id ?? "";
  const { taskId } = Route.useSearch();
  const { data: tasks } = useTasks({ projectId });
  const activeId = taskId ?? tasks?.[0]?.id ?? "";
  const { data: task, isLoading } = useTask(activeId);
  const { data: comments } = useComments(activeId);
  const createComment = useCreateComment();
  const [commentText, setCommentText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    const body = commentText.trim();
    if (!body || !activeId) return;
    createComment.mutate({ data: { taskId: activeId, body } }, {
      onSuccess: () => {
        setCommentText("");
        inputRef.current?.focus();
      },
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (isLoading) {
    return (
      <AppShell title="Tasks" subtitle="Loading…" rightPanel={false}>
        <div className="flex items-center justify-center py-20 text-muted-foreground text-[13px]">Loading task…</div>
      </AppShell>
    );
  }

  if (!task && (!tasks || tasks.length === 0)) {
    return (
      <AppShell title="Tasks" subtitle="No tasks yet" rightPanel={false}>
        <div className="flex items-center justify-center py-20 text-muted-foreground text-[13px]">No tasks found in this project.</div>
      </AppShell>
    );
  }

  const t = task ?? tasks?.[0];
  if (!t) {
    return (
      <AppShell title="Tasks" subtitle="Select a task" rightPanel={false}>
        <div className="flex items-center justify-center py-20 text-muted-foreground text-[13px]">No task selected.</div>
      </AppShell>
    );
  }

  const dueDate = t.dueDate ? format(new Date(t.dueDate), "dd MMM yyyy") : null;

  return (
    <AppShell title="Tasks" subtitle={t.title} rightPanel={false}>
      <div className="flex items-center gap-2 mb-5 flex-wrap">
        <button onClick={() => navigate({ to: "/app/boards" })} className="inline-flex items-center gap-1.5 text-[12.5px] text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Board
        </button>
        {tasks && tasks.length > 1 && (
          <div className="flex items-center gap-1.5 ml-4">
            <span className="text-[11.5px] text-muted-foreground">Switch:</span>
            <select
              value={t.id}
              onChange={(e) => navigate({ to: "/app/tasks", search: { taskId: e.target.value } })}
              className="h-8 rounded-md bg-card border border-border text-[12.5px] px-2 outline-none"
            >
              {tasks.map((tk) => (
                <option key={tk.id} value={tk.id}>{tk.title}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-5">
        <div className="space-y-5">
          <div className="card-surface p-6">
            <div className="flex items-start gap-3">
              <h1 className="text-[24px] font-semibold tracking-tight flex-1">{t.title}</h1>
              <button className="h-8 w-8 grid place-items-center rounded-md hover:bg-hover">
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <StatusPill s={statusLabel(t.status)} />
              <PriorityPill p={priorityLabel(t.priority)} />
              {dueDate && (
                <span className="inline-flex items-center gap-1 text-[11.5px] text-muted-foreground">
                  <Calendar className="h-3 w-3" /> {dueDate}
                </span>
              )}
            </div>

            <div className="mt-5 flex gap-1 border-b border-border">
              {["Overview", "Subtasks", "Files", "Activity"].map((tab, i) => (
                <button key={tab} className={`px-3.5 h-9 text-[13px] border-b-2 ${
                  i === 0 ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-5">
              <h3 className="text-[13px] font-semibold mb-2">Description</h3>
              <p className="text-[13.5px] text-muted-foreground leading-relaxed">
                {t.description || "No description provided."}
              </p>
            </div>
          </div>

          <Card title={`Comments (${comments?.length ?? 0})`}>
            <div className="space-y-4">
              {(!comments || comments.length === 0) && (
                <p className="text-[13px] text-muted-foreground">No comments yet.</p>
              )}
              {(comments ?? []).map((c: any) => (
                <div key={c.id} className="flex gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-[11px] font-semibold shrink-0">
                    {(c.user?.name) ? initials(c.user.name) : "?"}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-medium">{c.user?.name ?? "Unknown"}</span>
                      <span className="text-[11px] text-muted-foreground">
                        {c.createdAt ? format(new Date(c.createdAt), "MMM dd, HH:mm") : ""}
                      </span>
                    </div>
                    <p className="text-[13px] text-foreground/90 mt-0.5 leading-relaxed">{c.content}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 h-11 rounded-[10px] bg-hover/40 border border-border px-3">
              <input
                ref={inputRef}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add a comment…"
                className="flex-1 bg-transparent outline-none text-[13px] placeholder:text-muted-foreground"
              />
              <button className="h-7 w-7 grid place-items-center rounded-md hover:bg-hover text-muted-foreground">
                <Paperclip className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={handleSend}
                disabled={!commentText.trim() || createComment.isPending}
                className="h-8 w-8 grid place-items-center rounded-md bg-primary hover:bg-primary-glow text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card title="Properties">
            <Prop icon={<Users className="h-3.5 w-3.5" />} label="Assignee" value={
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-accent grid place-items-center text-[10px] font-semibold">
                  {t.assigneeId ? initials(t.assigneeId) : "—"}
                </div>
                <span>{t.assigneeId ? t.assigneeId.slice(0, 8) : "Unassigned"}</span>
              </div>
            } />
            <Prop icon={<Tag className="h-3.5 w-3.5" />} label="Priority" value={<PriorityPill p={priorityLabel(t.priority)} />} />
            <Prop icon={<Activity className="h-3.5 w-3.5" />} label="Status" value={<StatusPill s={statusLabel(t.status)} />} />
            <Prop icon={<Calendar className="h-3.5 w-3.5" />} label="Due date" value={dueDate ?? "—"} />
          </Card>

          <Card title="Activity">
            <div className="space-y-3">
              <div className="flex gap-2.5">
                <ChevronRight className="h-3 w-3 text-muted-foreground mt-1 shrink-0" />
                <p className="text-[12px] text-muted-foreground leading-snug flex-1">
                  <span className="text-foreground font-medium">Task created</span> ·{" "}
                  <span className="text-muted-foreground/70">{t.createdAt ? format(new Date(t.createdAt), "MMM dd") : "—"}</span>
                </p>
              </div>
              <div className="flex gap-2.5">
                <ChevronRight className="h-3 w-3 text-muted-foreground mt-1 shrink-0" />
                <p className="text-[12px] text-muted-foreground leading-snug flex-1">
                  <span className="text-foreground font-medium">Last updated</span> ·{" "}
                  <span className="text-muted-foreground/70">{t.updatedAt ? format(new Date(t.updatedAt), "MMM dd") : "—"}</span>
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Prop({ icon, label, value }: { icon: React.ReactNode; label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border last:border-0">
      <div className="flex items-center gap-2 text-[12.5px] text-muted-foreground">
        {icon} {label}
      </div>
      <div className="text-[12.5px] text-foreground">{value}</div>
    </div>
  );
}
