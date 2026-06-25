import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { AtSign, CheckCircle2, MessageSquare, FolderKanban, Briefcase, Bell } from "lucide-react";
import { useNotifications, useUnreadCount, useMarkAllRead } from "@/lib/hooks/useNotifications";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

export const Route = createFileRoute("/app/notifications")({
  head: () => ({ meta: [{ title: "Notifications — WorkForge" }] }),
  component: Notifications,
});

const typeIcons: Record<string, { icon: typeof Bell; color: string }> = {
  mention: { icon: AtSign, color: "text-primary" },
  assigned: { icon: CheckCircle2, color: "text-success" },
  comment: { icon: MessageSquare, color: "text-accent" },
  project: { icon: FolderKanban, color: "text-warning" },
  workspace: { icon: Briefcase, color: "text-muted-foreground" },
};

const defaultIcon = { icon: Bell, color: "text-muted-foreground" };

const tabs = ["all", "mention", "assigned", "comment", "update"] as const;
const tabLabels: Record<string, string> = { all: "All", mention: "Mentions", assigned: "Assigned", comment: "Comments", update: "Updates" };

function Notifications() {
  const [activeTab, setActiveTab] = useState("all");
  const { data: notifs } = useNotifications(activeTab === "all" ? undefined : activeTab);
  const { data: unreadCount } = useUnreadCount();
  const markAllRead = useMarkAllRead();

  const grouped = (notifs ?? []).reduce((acc, n) => {
    const label = !n.read ? "Unread" : (() => {
      const d = new Date(n.createdAt);
      const today = new Date();
      return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()
        ? "Today" : "Earlier";
    })();
    if (!acc.find((s) => s.label === label)) acc.push({ label, count: label === "Unread" ? 1 : undefined, items: [] as typeof notifs });
    const section = acc.find((s) => s.label === label)!;
    section.items.push(n);
    if (label === "Unread") section.count = section.items.length;
    return acc;
  }, [] as { label: string; count?: number; items: typeof notifs }[]);

  return (
    <AppShell title="Notifications" subtitle="Stay on top of what's happening across your workspaces." rightPanel={false}>
      <div className="flex items-center gap-2 mb-5 border-b border-border">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-3.5 h-10 text-[13px] border-b-2 transition ${
              activeTab === t ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tabLabels[t]}
            {t === "all" && unreadCount != null && unreadCount > 0 && (
              <span className="ml-1.5 text-[10px] font-semibold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">{unreadCount}</span>
            )}
          </button>
        ))}
        <button
          onClick={() => markAllRead.mutate()}
          disabled={markAllRead.isPending}
          className="ml-auto text-[12.5px] text-primary hover:text-primary-glow font-medium"
        >
          Mark all as read
        </button>
      </div>

      <div className="card-surface divide-y divide-border">
        {grouped.length === 0 && (
          <div className="px-5 py-12 text-center text-[13px] text-muted-foreground">No notifications yet.</div>
        )}
        {grouped.map((s) => (
          <div key={s.label}>
            <div className="px-5 py-3 flex items-center gap-2 bg-surface/40">
              <h3 className="text-[12px] uppercase tracking-wider text-muted-foreground font-medium">{s.label}</h3>
              {s.count != null && s.count > 0 && (
                <span className="text-[10px] font-semibold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5">{s.count}</span>
              )}
            </div>
            {s.items.map((n) => {
              const meta = typeIcons[n.type] ?? defaultIcon;
              const Icon = meta.icon;
              const time = formatDistanceToNow(new Date(n.createdAt), { addSuffix: true });
              return (
                <div key={n.id} className="flex items-start gap-3.5 px-5 py-4 hover:bg-hover/40 transition cursor-pointer">
                  <div className={`h-9 w-9 rounded-[10px] grid place-items-center shrink-0 bg-current/15 ${meta.color}`}>
                    <Icon className={`h-4 w-4 ${meta.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13.5px] text-foreground leading-snug">{n.title}</p>
                    {n.body && <p className="text-[12px] text-muted-foreground mt-0.5">{n.body}</p>}
                    <p className="text-[11.5px] text-muted-foreground mt-0.5">{time}</p>
                  </div>
                  {!n.read && <span className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0" />}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </AppShell>
  );
}
