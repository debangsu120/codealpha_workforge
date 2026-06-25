import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { ArrowUpRight, ArrowDownRight, CheckCircle2, Clock, Users, FolderKanban } from "lucide-react";
import {
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell, CartesianGrid,
} from "recharts";
import { useProjects } from "@/lib/hooks/useProjects";
import { useTasks } from "@/lib/hooks/useTasks";
import { useAuth } from "@/lib/auth/provider";
import { useNotifications } from "@/lib/hooks/useNotifications";
import { useMembers } from "@/lib/hooks/useTeam";
import { useWorkspaceContext } from "@/lib/workspace/provider";
import { format, formatDistanceToNow } from "date-fns";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — WorkForge" }] }),
  component: Dashboard,
});

const trend = [
  { d: "Mon", v: 12, p: 8 }, { d: "Tue", v: 18, p: 14 }, { d: "Wed", v: 22, p: 18 },
  { d: "Thu", v: 16, p: 20 }, { d: "Fri", v: 28, p: 22 }, { d: "Sat", v: 14, p: 10 }, { d: "Sun", v: 24, p: 18 },
];
const workload = [
  { name: "Alex", v: 8 }, { name: "Mike", v: 14 }, { name: "Sara", v: 11 },
  { name: "Omar", v: 6 }, { name: "Maria", v: 12 }, { name: "John", v: 9 },
];

const statusLabel = (s: string | null): string => {
  const map: Record<string, string> = {
    todo: "To Do", in_progress: "In Progress", done: "Done", review: "Review", backlog: "Backlog",
  };
  return map[s ?? "todo"] ?? "To Do";
};

const statusColor: Record<string, string> = {
  done: "#22C55E", in_progress: "#7C5CFF", todo: "#4F8CFF", review: "#F59E0B", backlog: "#94A3B8",
};

function Dashboard() {
  const navigate = useNavigate();
  const { session } = useAuth();
  const { workspaceId } = useWorkspaceContext();
  const { data: projects } = useProjects(workspaceId);
  const { data: allTasks } = useTasks({ workspaceId });
  const { data: doneTasks } = useTasks({ workspaceId, status: "done" });
  const { data: allNotifs } = useNotifications();
  const { data: members } = useMembers(workspaceId);

  const name = session?.user?.user_metadata?.full_name ?? session?.user?.email?.split("@")[0] ?? "there";
  const activeProjects = projects?.length ?? 0;
  const totalTasks = allTasks?.length ?? 0;
  const completedTasks = doneTasks?.length ?? 0;
  const memberCount = members?.length ?? 0;

  const statusCounts: Record<string, number> = {};
  (allTasks ?? []).forEach((t) => {
    const key = t.status ?? "todo";
    statusCounts[key] = (statusCounts[key] ?? 0) + 1;
  });

  const pieData = Object.entries(statusCounts).map(([key, value]) => ({
    name: statusLabel(key),
    value,
    color: statusColor[key] ?? "#94A3B8",
  }));

  const sortedTasks = [...(allTasks ?? [])].sort(
    (a, b) => new Date(b.createdAt ?? 0).getTime() - new Date(a.createdAt ?? 0).getTime()
  );
  const recentTasks = sortedTasks.slice(0, 4);

  const deadlines = (allTasks ?? [])
    .filter((t) => t.dueDate)
    .sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())
    .slice(0, 3)
    .map((t) => {
      const diff = Math.ceil((new Date(t.dueDate!).getTime() - Date.now()) / 86400000);
      return {
        title: t.title,
        project: t.projectId?.slice(0, 8) ?? "—",
        in: diff <= 0 ? "Overdue" : diff === 1 ? "1d" : `${diff}d`,
      };
    });

  const recentProjects = (projects ?? []).slice(0, 4);

  return (
    <AppShell title={`Good ${new Date().getHours() < 12 ? "morning" : "afternoon"}, ${name} 👋`} subtitle="Here's what's happening with your projects today.">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Metric label="Active Projects" value={String(activeProjects)} delta={`${activeProjects} total`} up icon={FolderKanban} color="text-primary" />
        <Metric label="Tasks Assigned" value={String(totalTasks)} delta={`${totalTasks} total`} up icon={CheckCircle2} color="text-accent" />
        <Metric label="Completed" value={String(completedTasks)} delta={completedTasks > 0 ? `${Math.round((completedTasks / (totalTasks || 1)) * 100)}%` : "0%"} up icon={CheckCircle2} color="text-success" />
        <Metric label="Team Members" value={String(memberCount)} delta="—" up icon={Users} color="text-warning" />
      </div>

      <div className="mt-5 grid lg:grid-cols-[2fr_1fr] gap-4">
        <Card title="Task Completion Trend" subtitle="Last 7 days">
          <div className="h-[260px]">
            <ResponsiveContainer>
              <LineChart data={trend}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="d" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="v" stroke="#7C5CFF" strokeWidth={2.5} dot={{ fill: "#7C5CFF", r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="p" stroke="#4F8CFF" strokeWidth={2.5} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Tasks by Status">
          <div className="h-[260px] relative">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData.length > 0 ? pieData : [{ name: "No data", value: 1, color: "#1E293B" }]} dataKey="value" innerRadius={62} outerRadius={92} paddingAngle={3} stroke="none">
                  {(pieData.length > 0 ? pieData : [{ name: "No data", value: 1, color: "#1E293B" }]).map((p) => <Cell key={p.name} fill={p.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 grid place-items-center pointer-events-none">
              <div className="text-center">
                <div className="text-[28px] font-semibold">{totalTasks}</div>
                <div className="text-[11px] text-muted-foreground">Total</div>
              </div>
            </div>
          </div>
          {pieData.length > 0 && (
            <div className="flex justify-center gap-4 text-[11.5px] -mt-2">
              {pieData.map((p) => (
                <div key={p.name} className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                  <span className="text-muted-foreground">{p.name}</span>
                  <span className="text-foreground font-medium">{Math.round((p.value / (totalTasks || 1)) * 100)}%</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="mt-5 grid lg:grid-cols-[1fr_1.4fr] gap-4">
        <Card title="Workload Overview" subtitle="Tasks per teammate">
          <div className="h-[240px]">
            <ResponsiveContainer>
              <BarChart data={workload}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(124,92,255,0.06)" }} />
                <Bar dataKey="v" fill="#7C5CFF" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="My Tasks" subtitle={`${recentTasks.length} recent`} action="View all" onAction={() => navigate({ to: "/app/tasks" })}>
          <div className="divide-y divide-border -mx-1">
            {recentTasks.length === 0 && (
              <div className="px-1 py-3 text-[13px] text-muted-foreground">No tasks yet.</div>
            )}
            {recentTasks.map((t) => (
              <div key={t.id} className="flex items-center gap-3 px-1 py-3">
                <input type="checkbox" className="accent-primary h-4 w-4" />
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] text-foreground truncate">{t.title}</div>
                  <div className="text-[11.5px] text-muted-foreground mt-0.5">{t.projectId?.slice(0, 8) ?? "—"}</div>
                </div>
                <PriorityPill p={priorityLabel(t.priority)} />
                <span className="text-[11.5px] text-muted-foreground whitespace-nowrap">
                  {t.dueDate ? format(new Date(t.dueDate), "MMM dd") : "—"}
                </span>
                <StatusPill s={statusLabel(t.status)} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid lg:grid-cols-3 gap-4">
        <Card title="Upcoming Deadlines">
          <div className="space-y-3">
            {deadlines.length === 0 && (
              <div className="p-3 text-[13px] text-muted-foreground">No upcoming deadlines.</div>
            )}
            {deadlines.map((d, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-[10px] bg-hover/40 border border-border">
                <div className="h-9 w-9 rounded-[10px] bg-warning/15 text-warning grid place-items-center">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium truncate">{d.title}</div>
                  <div className="text-[11.5px] text-muted-foreground">{d.project}</div>
                </div>
                <span className="text-[11.5px] font-medium text-warning">{d.in}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent Projects" action="View all" onAction={() => navigate({ to: "/app/projects" })}>
          <div className="space-y-2.5">
            {recentProjects.length === 0 && (
              <div className="p-3 text-[13px] text-muted-foreground">No projects yet.</div>
            )}
            {recentProjects.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-[10px] grid place-items-center text-[12px] font-semibold"
                  style={{ background: (p.color ?? "#7C5CFF") + "30", color: p.color ?? "#7C5CFF" }}
                >
                  {p.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium truncate">{p.name}</div>
                  <div className="mt-1.5 h-1 rounded-full bg-border overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${p.progress ?? 0}%` }} />
                  </div>
                </div>
                <span className="text-[12px] text-muted-foreground">{p.progress ?? 0}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Notifications" action="View all" onAction={() => navigate({ to: "/app/notifications" })}>
          <div className="space-y-3">
            {(allNotifs ?? []).length === 0 && (
              <p className="text-[12.5px] text-muted-foreground">No notifications yet.</p>
            )}
            {(allNotifs ?? []).slice(0, 4).map((n) => (
              <div key={n.id} className="flex gap-3">
                <div className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${n.read ? "bg-transparent" : "bg-primary"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] text-foreground leading-snug">{n.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

const priorityLabel = (p: string | null): "High" | "Medium" | "Low" => {
  const map: Record<string, "High" | "Medium" | "Low"> = { high: "High", medium: "Medium", low: "Low" };
  return map[p ?? "medium"] ?? "Medium";
};

export const tooltipStyle = {
  background: "#161F31",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 10,
  fontSize: 12,
  color: "#F8FAFC",
};

export function Card({
  title, subtitle, action, onAction, children,
}: { title?: string; subtitle?: string; action?: string; onAction?: () => void; children: React.ReactNode }) {
  return (
    <div className="card-surface p-5">
      {(title || action) && (
        <div className="flex items-start justify-between mb-4">
          <div>
            {title && <h3 className="text-[14.5px] font-semibold text-foreground">{title}</h3>}
            {subtitle && <p className="text-[12px] text-muted-foreground mt-0.5">{subtitle}</p>}
          </div>
          {action && <button onClick={onAction} className="text-[12px] text-primary hover:text-primary-glow font-medium">{action}</button>}
        </div>
      )}
      {children}
    </div>
  );
}

function Metric({ label, value, delta, up, icon: Icon, color }: any) {
  return (
    <div className="card-surface p-5">
      <div className="flex items-start justify-between">
        <div className={`h-9 w-9 rounded-[10px] grid place-items-center ${color} bg-current/15`}>
          <Icon className={`h-4.5 w-4.5 ${color}`} />
        </div>
        <span className={`inline-flex items-center gap-0.5 text-[11.5px] font-medium ${up ? "text-success" : "text-danger"}`}>
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {delta}
        </span>
      </div>
      <div className="mt-4 text-[28px] font-semibold tracking-tight">{value}</div>
      <div className="text-[12.5px] text-muted-foreground mt-0.5">{label}</div>
    </div>
  );
}

export function PriorityPill({ p }: { p: "High" | "Medium" | "Low" }) {
  const map = {
    High: "bg-danger/15 text-danger",
    Medium: "bg-warning/15 text-warning",
    Low: "bg-info/15 text-info",
  };
  return <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${map[p]}`}>{p}</span>;
}
export function StatusPill({ s }: { s: string }) {
  const map: Record<string, string> = {
    "In Progress": "bg-primary/15 text-primary",
    "To Do": "bg-muted-foreground/15 text-muted-foreground",
    "Done": "bg-success/15 text-success",
    "Review": "bg-accent/15 text-accent",
    "Backlog": "bg-hover text-muted-foreground",
  };
  return <span className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${map[s] || map["To Do"]}`}>{s}</span>;
}


