import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Card } from "./app.dashboard";
import { Bell, Lock, Palette, Users, CreditCard, User, Briefcase, Check } from "lucide-react";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — WorkForge" }] }),
  component: Settings,
});

const tabs = [
  { l: "Profile", i: User, a: true },
  { l: "Workspace", i: Briefcase },
  { l: "Notifications", i: Bell },
  { l: "Security", i: Lock },
  { l: "Appearance", i: Palette },
  { l: "Members", i: Users },
  { l: "Billing", i: CreditCard },
];

function Settings() {
  return (
    <AppShell title="Settings" subtitle="Manage your account and workspace preferences." rightPanel={false}>
      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <aside className="space-y-1">
          {tabs.map((t) => (
            <button key={t.l} className={`w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-[13px] transition ${
              t.a ? "bg-primary/15 text-foreground" : "text-muted-foreground hover:bg-hover hover:text-foreground"
            }`}>
              <t.i className={`h-4 w-4 ${t.a ? "text-primary" : ""}`} /> {t.l}
            </button>
          ))}
        </aside>

        <div className="space-y-5 max-w-2xl">
          <Card title="Profile" subtitle="Update your personal information.">
            <div className="flex items-center gap-4 mb-5">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-[20px] font-semibold">AM</div>
              <div className="flex gap-2">
                <button className="h-9 px-3 rounded-[10px] bg-card border border-border hover:bg-hover text-[12.5px]">Upload photo</button>
                <button className="h-9 px-3 rounded-[10px] text-[12.5px] text-danger hover:bg-danger/10">Remove</button>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Full name" value="Alex Morgan" />
              <Input label="Email" value="alex@workforge.com" />
              <Input label="Role" value="Product Designer" />
              <Input label="Timezone" value="UTC−05:00 Eastern" />
            </div>
            <div className="mt-5">
              <label className="text-[12.5px] font-medium block mb-1.5">Bio</label>
              <textarea
                rows={3}
                defaultValue="Designer focused on building tools that get out of the way."
                className="w-full rounded-[10px] bg-card border border-border px-3.5 py-2.5 text-[13.5px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 resize-none"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button className="h-9 px-4 rounded-[10px] bg-card border border-border hover:bg-hover text-[12.5px]">Cancel</button>
              <button className="h-9 px-4 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[12.5px] font-medium inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5" /> Save changes
              </button>
            </div>
          </Card>

          <Card title="Notifications" subtitle="Choose what you want to be notified about.">
            <div className="space-y-3.5">
              {[
                { l: "Email me when I'm mentioned", d: "Get an email any time you're @-mentioned.", on: true },
                { l: "Task assignments", d: "Notify when a task is assigned to you.", on: true },
                { l: "Weekly summary", d: "A digest every Monday morning.", on: false },
                { l: "Product updates", d: "Hear about new features first.", on: true },
              ].map((s) => (
                <div key={s.l} className="flex items-center justify-between p-3.5 rounded-[10px] bg-hover/40 border border-border">
                  <div>
                    <div className="text-[13px] font-medium">{s.l}</div>
                    <div className="text-[11.5px] text-muted-foreground">{s.d}</div>
                  </div>
                  <Toggle on={s.on} />
                </div>
              ))}
            </div>
          </Card>

          <Card title="Security" subtitle="Manage authentication and active sessions.">
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3.5 rounded-[10px] bg-hover/40 border border-border">
                <div>
                  <div className="text-[13px] font-medium">Two-factor authentication</div>
                  <div className="text-[11.5px] text-muted-foreground">Enabled · Authenticator app</div>
                </div>
                <button className="text-[12px] text-primary font-medium">Configure</button>
              </div>
              <div className="flex items-center justify-between p-3.5 rounded-[10px] bg-hover/40 border border-border">
                <div>
                  <div className="text-[13px] font-medium">Password</div>
                  <div className="text-[11.5px] text-muted-foreground">Last changed 3 months ago</div>
                </div>
                <button className="text-[12px] text-primary font-medium">Change</button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function Input({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-[12.5px] font-medium block mb-1.5">{label}</label>
      <input
        defaultValue={value}
        className="w-full h-[42px] rounded-[10px] bg-card border border-border px-3.5 text-[13.5px] outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <button className={`relative h-6 w-11 rounded-full transition ${on ? "bg-primary" : "bg-hover border border-border"}`}>
      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${on ? "left-[22px]" : "left-0.5"}`} />
    </button>
  );
}
