import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Briefcase,
  FolderKanban,
  Columns3,
  CheckSquare,
  BarChart3,
  Users,
  Bell,
  Settings,
  Search,
  Plus,
  ChevronDown,
  Sparkles,
  Activity,
  MessageSquare,
  Circle,
  UserPlus,
  FileText,
  User as UserIcon,
} from "lucide-react";
import { Logo } from "./logo";
import { ReactNode, useEffect, useRef, useState } from "react";
import { useWorkspaceContext } from "@/lib/workspace/provider";
import { useMembers } from "@/lib/hooks/useTeam";
import { useAuth } from "@/lib/auth/provider";
import { useUnreadCount } from "@/lib/hooks/useNotifications";
import { search } from "@/lib/api/search";

const avatarColors = ["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B", "#06B6D4", "#EF4444", "#8B5CF6", "#EC4899"];

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { workspaceId, workspaces, setWorkspaceId } = useWorkspaceContext();
  const { data: members } = useMembers(workspaceId);
  const { session } = useAuth();
  const { data: unreadCount } = useUnreadCount();

  const nav = [
    { label: "Dashboard", to: "/app/dashboard", icon: LayoutDashboard },
    { label: "Workspaces", to: "/app/workspaces", icon: Briefcase },
    { label: "Projects", to: "/app/projects", icon: FolderKanban },
    { label: "Boards", to: "/app/boards", icon: Columns3 },
    { label: "Tasks", to: "/app/tasks", icon: CheckSquare },
    { label: "Analytics", to: "/app/analytics", icon: BarChart3 },
    { label: "Team", to: "/app/team", icon: Users },
    { label: "Notifications", to: "/app/notifications", icon: Bell, badge: unreadCount ?? 0 },
    { label: "Settings", to: "/app/settings", icon: Settings },
  ];

  const onlineMembers = (members ?? []).filter((m: any) => m.status === "online");
  const currentWs = workspaces.find((w) => w.id === workspaceId);
  const userName = session?.user?.user_metadata?.full_name ?? session?.user?.email?.split("@")[0] ?? "User";
  const userEmail = session?.user?.email ?? "";
  const userInitials = userName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <aside className="hidden lg:flex w-[280px] shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="px-5 py-5">
        <Logo />
      </div>

      <div className="px-3 pb-3">
        <div className="relative">
          <select
            value={workspaceId}
            onChange={(e) => setWorkspaceId(e.target.value)}
            className="w-full appearance-none flex items-center gap-2 px-3 py-2.5 rounded-[10px] bg-card border border-border hover:bg-hover transition text-[13px] font-medium text-foreground outline-none cursor-pointer"
          >
            {workspaces.map((w) => (
              <option key={w.id} value={w.id}>{w.name}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
        <div className="px-3 pt-3 pb-2 text-[11px] uppercase tracking-wider text-muted-foreground/70 font-medium">
          {currentWs?.name ?? "Workspace"}
        </div>
        {nav.map((item) => {
          const active = pathname === item.to || (item.to !== "/app/dashboard" && pathname.startsWith(item.to));
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-3 px-3 py-2 rounded-[10px] text-[13.5px] transition relative ${
                active
                  ? "bg-primary/15 text-foreground"
                  : "text-sidebar-foreground hover:bg-hover hover:text-foreground"
              }`}
            >
              {active && <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-primary" />}
              <Icon className={`h-[17px] w-[17px] ${active ? "text-primary" : ""}`} />
              <span className="flex-1">{item.label}</span>
              {item.badge != null && item.badge > 0 && (
                <span className="text-[10px] font-semibold bg-primary text-primary-foreground rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-border">
        <div className="rounded-[12px] bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20 p-3.5">
          <div className="flex items-center gap-2 text-[12px] font-semibold text-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Upgrade to Pro
          </div>
          <p className="text-[11.5px] text-muted-foreground mt-1 leading-relaxed">
            Unlimited automations, advanced analytics & more.
          </p>
          <button className="mt-3 w-full text-[12px] font-medium bg-primary hover:bg-primary-glow text-primary-foreground h-8 rounded-md transition">
            Upgrade
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2.5 px-2 py-2 rounded-md hover:bg-hover transition cursor-pointer">
          <div className="relative">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-semibold text-white">
              {userInitials || "U"}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-success border-2 border-sidebar" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[12.5px] font-medium text-foreground truncate">{userName}</div>
            <div className="text-[11px] text-muted-foreground truncate">{userEmail}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function TopBar({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [newMenuOpen, setNewMenuOpen] = useState(false);
  const navigate = useNavigate();
  const newMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (newMenuRef.current && !newMenuRef.current.contains(e.target as Node)) {
        setNewMenuOpen(false);
      }
    };
    if (newMenuOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [newMenuOpen]);

  return (
    <header className="h-[68px] border-b border-border bg-background/60 backdrop-blur-xl flex items-center px-6 sticky top-0 z-20">
      <div className="flex-1 min-w-0">
        <h1 className="text-[20px] font-semibold tracking-tight text-foreground truncate">{title}</h1>
        {subtitle && <p className="text-[12.5px] text-muted-foreground truncate">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-2.5">
        <button
          onClick={() => setSearchOpen(true)}
          className="hidden md:flex items-center gap-2 h-9 w-72 rounded-[10px] bg-card border border-border px-3 text-muted-foreground hover:bg-hover transition cursor-pointer"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left text-[13px] text-muted-foreground">Search projects, tasks, people\u2026</span>
          <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-hover border border-border">\u2318K</kbd>
        </button>
        <button className="h-9 w-9 grid place-items-center rounded-[10px] bg-card border border-border hover:bg-hover transition relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-danger" />
        </button>
        {actions}
        <div className="relative" ref={newMenuRef}>
          <button
            onClick={() => setNewMenuOpen(!newMenuOpen)}
            className="h-9 px-3.5 inline-flex items-center gap-1.5 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium transition"
          >
            <Plus className="h-4 w-4" /> New
          </button>
          {newMenuOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 rounded-[12px] bg-card border border-border shadow-xl py-1.5 z-30">
              <button
                onClick={() => { setNewMenuOpen(false); navigate({ to: "/app/projects" }); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-foreground hover:bg-hover transition text-left"
              >
                <FolderKanban className="h-4 w-4 text-muted-foreground" /> New Project
              </button>
              <button
                onClick={() => { setNewMenuOpen(false); navigate({ to: "/app/boards" }); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-foreground hover:bg-hover transition text-left"
              >
                <Columns3 className="h-4 w-4 text-muted-foreground" /> New Task
              </button>
              <button
                onClick={() => { setNewMenuOpen(false); navigate({ to: "/app/team" }); }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-foreground hover:bg-hover transition text-left"
              >
                <UserPlus className="h-4 w-4 text-muted-foreground" /> Invite Member
              </button>
            </div>
          )}
        </div>
      </div>
      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} onOpen={() => setSearchOpen(true)} />
    </header>
  );
}

export function RightPanel() {
  const { workspaceId } = useWorkspaceContext();
  const { data: members } = useMembers(workspaceId);
  const [userStatus, setUserStatus] = useState("online");
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);

  const onlineMembers = (members ?? []).filter((m: any) => m.status === "online");
  const otherCount = Math.max(0, onlineMembers.length - 4);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (statusRef.current && !statusRef.current.contains(e.target as Node)) setShowStatusMenu(false);
    };
    if (showStatusMenu) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showStatusMenu]);

  return (
    <aside className="hidden xl:flex w-[340px] shrink-0 flex-col border-l border-border bg-sidebar/60">
      <div className="px-5 py-5 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-foreground">Activity</h3>
          <button className="text-[12px] text-muted-foreground hover:text-foreground">View all</button>
        </div>
      </div>

      <div className="px-5 py-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            <span className="text-[12px] font-medium text-foreground">Online &middot; {onlineMembers.length}</span>
          </div>
        </div>
        <div className="flex -space-x-2">
          {onlineMembers.slice(0, 4).map((m: any, i: number) => (
            <div
              key={m.id}
              title={m.name ?? "Member"}
              className="h-8 w-8 rounded-full border-2 border-sidebar flex items-center justify-center text-[10px] font-semibold text-white"
              style={{ background: avatarColors[i % avatarColors.length] }}
            >
              {(m.name ?? "?").split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
            </div>
          ))}
          {otherCount > 0 && (
            <div className="h-8 w-8 rounded-full border-2 border-sidebar bg-hover flex items-center justify-center text-[10px] text-muted-foreground">
              +{otherCount}
            </div>
          )}
          {onlineMembers.length === 0 && (
            <div className="text-[12px] text-muted-foreground">No members online</div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground/70 font-medium flex items-center gap-2">
          <Activity className="h-3 w-3" /> Recent Activity
        </div>
        <div className="text-[12px] text-muted-foreground text-center py-8">
          Activity feed coming soon.
        </div>
      </div>

      <div className="p-4 border-t border-border relative" ref={statusRef}>
        <button
          onClick={() => setShowStatusMenu(!showStatusMenu)}
          className="w-full h-9 rounded-[10px] bg-card border border-border hover:bg-hover text-[12.5px] text-muted-foreground flex items-center justify-center gap-2 transition"
        >
          <Circle className={`h-3 w-3 ${userStatus === "online" ? "text-success" : userStatus === "away" ? "text-warning" : userStatus === "busy" ? "text-danger" : "text-muted-foreground"}`} />
          {userStatus === "online" ? "Online" : userStatus === "away" ? "Away" : userStatus === "busy" ? "Busy" : "Offline"}
        </button>
        {showStatusMenu && (
          <div className="absolute bottom-full left-4 right-4 mb-1 rounded-[10px] bg-card border border-border shadow-xl py-1 z-30">
            {[
              { label: "Online", value: "online", color: "text-success" },
              { label: "Away", value: "away", color: "text-warning" },
              { label: "Busy", value: "busy", color: "text-danger" },
              { label: "Offline", value: "offline", color: "text-muted-foreground" },
            ].map((s) => (
              <button
                key={s.value}
                onClick={() => { setUserStatus(s.value); setShowStatusMenu(false); }}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-[13px] text-left hover:bg-hover ${userStatus === s.value ? "text-foreground" : "text-muted-foreground"}`}
              >
                <Circle className={`h-3 w-3 ${s.color}`} />
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}

function CommandPalette({ open, onClose, onOpen }: { open: boolean; onClose: () => void; onOpen: () => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ projects: any[]; tasks: any[]; users: any[] }>({ projects: [], tasks: [], users: [] });
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (open) { onClose(); }
        else { setQuery(""); setResults({ projects: [], tasks: [], users: [] }); onOpen(); }
      }
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose, onOpen]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const q = query.trim();
    if (!q) { setResults({ projects: [], tasks: [], users: [] }); return; }
    setLoading(true);
    timerRef.current = setTimeout(async () => {
      try {
        const res = await search({ data: { query: q } });
        setResults(res);
      } catch {
        setResults({ projects: [], tasks: [], users: [] });
      }
      setLoading(false);
    }, 300);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [query]);

  if (!open) return null;

  const allResults = [
    ...results.projects.map((r: any) => ({ ...r, group: "Projects", icon: FolderKanban, to: "/app/projects" as const })),
    ...results.tasks.map((r: any) => ({ ...r, group: "Tasks", icon: CheckSquare, to: "/app/tasks" as const, search: { taskId: r.id } })),
    ...results.users.map((r: any) => ({ ...r, group: "Users", icon: UserIcon, to: "/app/team" as const })),
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]" onClick={onClose}>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-[560px] rounded-[14px] bg-sidebar border border-border shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 h-14 border-b border-border">
          <Search className="h-4 w-4 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, tasks, people\u2026"
            className="flex-1 bg-transparent outline-none text-[14px] text-foreground placeholder:text-muted-foreground"
          />
          <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-hover border border-border text-muted-foreground">ESC</kbd>
        </div>
        <div className="max-h-[360px] overflow-y-auto p-2">
          {loading && (
            <div className="py-8 text-center text-[13px] text-muted-foreground">Searching\u2026</div>
          )}
          {!loading && query.trim() && allResults.length === 0 && (
            <div className="py-8 text-center text-[13px] text-muted-foreground">No results found.</div>
          )}
          {!loading && allResults.length > 0 && (
            <div className="space-y-1">
              {(["Projects", "Tasks", "Users"] as const).map((group) => {
                const items = allResults.filter((r) => r.group === group);
                if (items.length === 0) return null;
                return (
                  <div key={group}>
                    <div className="px-3 py-1.5 text-[11px] uppercase tracking-wider text-muted-foreground/70 font-medium">{group}</div>
                    {items.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={`${group}-${i}`}
                          onClick={() => {
                            onClose();
                            const params: any = { to: item.to };
                            if (item.search) params.search = item.search;
                            navigate(params);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[10px] hover:bg-hover text-left transition"
                        >
                          <div className="h-8 w-8 rounded-[10px] bg-primary/15 grid place-items-center shrink-0">
                            <Icon className="h-4 w-4 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[13px] font-medium text-foreground truncate">{item.title}</div>
                            {item.subtitle && (
                              <div className="text-[11.5px] text-muted-foreground truncate">{item.subtitle}</div>
                            )}
                          </div>
                          <span className="text-[10px] text-muted-foreground bg-hover px-1.5 py-0.5 rounded">{item.type}</span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          )}
          {!query.trim() && (
            <div className="py-8 text-center text-[13px] text-muted-foreground">Type to search across projects, tasks, and people.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export function AppShell({
  title,
  subtitle,
  children,
  actions,
  rightPanel = true,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  actions?: ReactNode;
  rightPanel?: boolean;
}) {
  const { session, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !session) {
      navigate({ to: "/login" });
    }
  }, [loading, session, navigate]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title={title} subtitle={subtitle} actions={actions} />
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto px-6 py-6">{children}</div>
        </main>
      </div>
      {rightPanel && <RightPanel />}
    </div>
  );
}
