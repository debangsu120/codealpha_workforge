import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Search, SlidersHorizontal, UserPlus, MoreHorizontal, X } from "lucide-react";
import { useMembers, useUpdateMemberRole, useRemoveMember, useInviteMember } from "@/lib/hooks/useTeam";
import { useWorkspaceContext } from "@/lib/workspace/provider";
import { useState, useRef, useEffect } from "react";

export const Route = createFileRoute("/app/team")({
  head: () => ({ meta: [{ title: "Team — WorkForge" }] }),
  component: Team,
});

const statusColor: Record<string, string> = { online: "text-success", offline: "text-muted-foreground", away: "text-warning" };
const roleColor: Record<string, string> = {
  admin: "bg-primary/15 text-primary", member: "bg-accent/15 text-accent", viewer: "bg-muted-foreground/15 text-muted-foreground",
};
const avatarColors = ["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B", "#06B6D4", "#EF4444", "#8B5CF6", "#EC4899"];

function getName(m: any) { return m.name || m.user?.name || "Unknown"; }
function getEmail(m: any) { return m.email || m.user?.email || ""; }
function getInitials(m: any) {
  const name = getName(m);
  return name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);
}

function Team() {
  const { workspaceId } = useWorkspaceContext();
  const { data: members, isLoading } = useMembers(workspaceId);
  const updateMemberRole = useUpdateMemberRole();
  const removeMember = useRemoveMember();
  const inviteMember = useInviteMember();

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [editingRole, setEditingRole] = useState<string | null>(null);
  const [menuMemberId, setMenuMemberId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const roleMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuMemberId(null);
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target as Node)) setShowRoleMenu(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = (members ?? []).filter((m: any) => {
    const name = getName(m).toLowerCase();
    const email = getEmail(m).toLowerCase();
    const q = searchQuery.toLowerCase();
    if (q && !name.includes(q) && !email.includes(q)) return false;
    if (roleFilter && m.role !== roleFilter) return false;
    return true;
  });

  const handleInvite = () => {
    if (!inviteEmail.trim() || !workspaceId) return;
    inviteMember.mutate({ data: { workspaceId, email: inviteEmail } }, {
      onSuccess: () => { setInviteEmail(""); setShowInvite(false); },
    });
  };

  return (
    <AppShell title="Team" subtitle="Manage your team members and their roles.">
      <div className="flex flex-wrap items-center gap-2.5 mb-5">
        <div className="flex-1 min-w-[240px] flex items-center gap-2 h-10 rounded-[10px] bg-card border border-border px-3.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search members…"
            className="flex-1 bg-transparent outline-none text-[13.5px] placeholder:text-muted-foreground"
          />
        </div>
        <div className="relative" ref={roleMenuRef}>
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="h-10 px-3.5 rounded-[10px] bg-card border border-border hover:bg-hover text-[13px] inline-flex items-center gap-1.5"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" /> {roleFilter ? roleFilter : "Role"}
          </button>
          {showRoleMenu && (
            <div className="absolute left-0 top-full mt-1 w-36 rounded-[10px] bg-card border border-border shadow-xl py-1 z-30">
              <button onClick={() => { setRoleFilter(""); setShowRoleMenu(false); }} className="w-full px-3.5 py-2 text-[13px] text-left hover:bg-hover">All roles</button>
              <button onClick={() => { setRoleFilter("admin"); setShowRoleMenu(false); }} className="w-full px-3.5 py-2 text-[13px] text-left hover:bg-hover">Admin</button>
              <button onClick={() => { setRoleFilter("member"); setShowRoleMenu(false); }} className="w-full px-3.5 py-2 text-[13px] text-left hover:bg-hover">Member</button>
              <button onClick={() => { setRoleFilter("viewer"); setShowRoleMenu(false); }} className="w-full px-3.5 py-2 text-[13px] text-left hover:bg-hover">Viewer</button>
            </div>
          )}
        </div>
        <button onClick={() => setEditingRole("admin")} className="h-10 px-3.5 rounded-[10px] bg-card border border-border hover:bg-hover text-[13px]">
          Manage roles
        </button>
        <button
          onClick={() => setShowInvite(true)}
          className="h-10 px-3.5 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium inline-flex items-center gap-1.5"
        >
          <UserPlus className="h-3.5 w-3.5" /> Invite Member
        </button>
      </div>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-left text-[11.5px] uppercase tracking-wider text-muted-foreground border-b border-border">
              <th className="px-5 py-3 font-medium">Member</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium w-12"></th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={4} className="px-5 py-10 text-center text-[13px] text-muted-foreground">Loading members…</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={4} className="px-5 py-10 text-center text-[13px] text-muted-foreground">No members found.</td></tr>
            ) : (
              filtered.map((m: any, i: number) => (
                <tr key={m.id} className="border-b border-border last:border-0 hover:bg-hover/40 transition">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full grid place-items-center text-[11px] font-semibold text-white"
                        style={{ background: avatarColors[i % avatarColors.length] }}>
                        {getInitials(m)}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{getName(m)}</div>
                        <div className="text-[11.5px] text-muted-foreground">{getEmail(m)}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    {editingRole === m.id ? (
                      <select
                        value={m.role}
                        onChange={(e) => {
                          updateMemberRole.mutate({ data: { memberId: m.id, role: e.target.value } });
                          setEditingRole(null);
                        }}
                        className="h-8 rounded-md bg-card border border-border text-[12px] px-2 outline-none"
                        autoFocus
                        onBlur={() => setEditingRole(null)}
                      >
                        <option value="admin">Admin</option>
                        <option value="member">Member</option>
                        <option value="viewer">Viewer</option>
                      </select>
                    ) : (
                      <span
                        onClick={() => setEditingRole(m.id)}
                        className={`cursor-pointer text-[11px] font-semibold px-2 py-0.5 rounded-full ${roleColor[m.role?.toLowerCase()] ?? roleColor.member}`}
                      >
                        {m.role}
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center gap-1.5 text-[12px] ${statusColor[m.status?.toLowerCase()] ?? statusColor.offline}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {(m.status ?? "offline").charAt(0).toUpperCase() + (m.status ?? "offline").slice(1)}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 relative">
                    <button
                      onClick={() => setMenuMemberId(menuMemberId === m.id ? null : m.id)}
                      className="h-7 w-7 grid place-items-center rounded-md hover:bg-hover"
                    >
                      <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                    </button>
                    {menuMemberId === m.id && (
                      <div ref={menuRef} className="absolute right-0 top-full mt-1 w-40 rounded-[10px] bg-card border border-border shadow-xl py-1 z-30">
                        <button
                          onClick={() => { setEditingRole(m.id); setMenuMemberId(null); }}
                          className="w-full px-3.5 py-2 text-[13px] text-left hover:bg-hover"
                        >
                          Change role
                        </button>
                        <button
                          onClick={() => {
                            removeMember.mutate({ data: { memberId: m.id } });
                            setMenuMemberId(null);
                          }}
                          className="w-full px-3.5 py-2 text-[13px] text-left hover:bg-hover text-danger"
                        >
                          Remove member
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showInvite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowInvite(false)}>
          <div className="bg-card border border-border rounded-[14px] p-6 w-full max-w-sm mx-4" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-semibold">Invite Member</h3>
              <button onClick={() => setShowInvite(false)} className="h-7 w-7 grid place-items-center rounded-md hover:bg-hover">
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              value={inviteEmail}
              onChange={e => setInviteEmail(e.target.value)}
              placeholder="Email address"
              type="email"
              className="w-full h-10 rounded-[10px] bg-hover border border-border px-3 text-[13px] outline-none focus:border-primary/60 mb-4"
              autoFocus
              onKeyDown={e => e.key === "Enter" && handleInvite()}
            />
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowInvite(false)} className="h-9 px-4 rounded-md bg-card border border-border hover:bg-hover text-[13px]">Cancel</button>
              <button
                onClick={handleInvite}
                disabled={!inviteEmail.trim() || inviteMember.isPending}
                className="h-9 px-4 rounded-md bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium disabled:opacity-50"
              >
                {inviteMember.isPending ? "Inviting…" : "Invite"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
