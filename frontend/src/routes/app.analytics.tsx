import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card, tooltipStyle } from "./app.dashboard";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { useDashboardMetrics, useVelocityTrend, useTaskDistribution, useTeamProductivity, useProjectProgress, useActivityHeatmap } from "@/lib/hooks/useAnalytics";
import { useWorkspaceContext } from "@/lib/workspace/provider";

export const Route = createFileRoute("/app/analytics")({
  head: () => ({ meta: [{ title: "Analytics — WorkForge" }] }),
  component: Analytics,
});

function Analytics() {
  const { workspaceId } = useWorkspaceContext();
  const { data: metrics } = useDashboardMetrics(workspaceId);
  const { data: velocity } = useVelocityTrend(workspaceId);
  const { data: distribution } = useTaskDistribution(workspaceId);
  const { data: productivity } = useTeamProductivity(workspaceId);
  const { data: progress } = useProjectProgress(workspaceId);
  const { data: heatmapData } = useActivityHeatmap(workspaceId);

  const heatmap: { day: string; hours: number[] }[] = [];
  const dayOrder = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  for (const day of dayOrder) {
    const hours: number[] = [];
    for (let h = 0; h < 24; h++) {
      const cell = (heatmapData ?? []).find((c) => c.day === day && c.hour === h);
      hours.push(cell?.intensity ?? 0);
    }
    heatmap.push({ day, hours });
  }

  const m = metrics ?? { completed: 0, tasksAssigned: 0, inProgress: 0, overdue: 0 };

  return (
    <AppShell title="Analytics" subtitle="Track your team's productivity and progress." rightPanel={false}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Total Tasks" value={String(m.tasksAssigned)} delta={`${m.tasksAssigned} total`} />
        <Stat label="Completed" value={String(m.completed)} delta={m.tasksAssigned > 0 ? `${Math.round((m.completed / m.tasksAssigned) * 100)}%` : "0%"} />
        <Stat label="In Progress" value={String(m.inProgress)} delta={`${m.inProgress} active`} />
        <Stat label="Overdue" value={String(m.overdue)} delta={m.overdue > 0 ? `${m.overdue} tasks` : "None"} />
      </div>

      <div className="mt-5 grid lg:grid-cols-[2fr_1fr] gap-4">
        <Card title="Velocity" subtitle="Completed vs planned (last 12 weeks)">
          <div className="h-[280px]">
            <ResponsiveContainer>
              <AreaChart data={velocity ?? []}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7C5CFF" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#7C5CFF" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4F8CFF" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#4F8CFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="week" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="planned" stroke="#4F8CFF" strokeWidth={2} fill="url(#g2)" />
                <Area type="monotone" dataKey="completed" stroke="#7C5CFF" strokeWidth={2.5} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Task Distribution" subtitle="By project">
          <div className="h-[220px] relative">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={distribution?.length ? distribution : [{ department: "No data", value: 1, color: "#1E293B" }]} dataKey="value" nameKey="department" innerRadius={55} outerRadius={88} paddingAngle={3} stroke="none">
                  {(distribution?.length ? distribution : [{ department: "No data", value: 1, color: "#1E293B" }]).map((p) => <Cell key={p.department} fill={p.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-1">
            {(distribution ?? []).map((d) => (
              <div key={d.department} className="flex items-center gap-2 text-[12px]">
                <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                <span className="flex-1 text-muted-foreground">{d.department}</span>
                <span className="font-medium">{d.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid lg:grid-cols-2 gap-4">
        <Card title="Team Productivity" subtitle="Tasks completed per day">
          <div className="h-[220px]">
            <ResponsiveContainer>
              <BarChart data={productivity ?? []}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="d" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(124,92,255,0.06)" }} />
                <Bar dataKey="v" radius={[6, 6, 0, 0]}>
                  {(productivity ?? []).map((_, i) => <Cell key={i} fill={i % 2 === 1 ? "#7C5CFF" : "#4F8CFF"} fillOpacity={i % 2 === 1 ? 1 : 0.55} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Project Progress" subtitle="Active projects">
          <div className="space-y-4">
            {(progress ?? []).length === 0 && (
              <div className="text-[13px] text-muted-foreground text-center py-4">No projects yet.</div>
            )}
            {(progress ?? []).slice(0, 5).map((p) => (
              <div key={p.project}>
                <div className="flex items-center justify-between text-[12.5px] mb-1.5">
                  <span className="text-foreground">{p.project}</span>
                  <span className="text-muted-foreground">{p.progress ?? 0}%</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${p.progress ?? 0}%`, background: p.color ?? "#7C5CFF" }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5">
        <Card title="Activity Heatmap" subtitle="Tasks created · last 7 days × 24 hours">
          <div className="overflow-x-auto">
            <div className="flex flex-col gap-1 min-w-[600px]">
              {heatmap.map((row, ri) => (
                <div key={ri} className="flex items-center gap-1">
                  <span className="text-[10.5px] text-muted-foreground w-8">{row.day}</span>
                  {row.hours.map((v, ci) => (
                    <div key={ci} className="h-4 flex-1 rounded-sm" style={{
                      background: `rgba(124,92,255,${0.08 + (v / 100) * 0.85})`,
                    }} />
                  ))}
                </div>
              ))}
              <div className="flex items-center gap-2 mt-2 text-[10.5px] text-muted-foreground">
                <span>Less</span>
                {[0.1, 0.3, 0.5, 0.7, 0.9].map((o) => (
                  <div key={o} className="h-3 w-5 rounded-sm" style={{ background: `rgba(124,92,255,${o})` }} />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Stat({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <div className="card-surface p-5">
      <div className="text-[11.5px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="text-[30px] font-semibold tracking-tight text-foreground">{value}</div>
        <div className="text-[11.5px] text-muted-foreground">{delta}</div>
      </div>
    </div>
  );
}
