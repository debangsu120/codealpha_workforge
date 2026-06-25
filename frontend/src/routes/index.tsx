import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import {
  ArrowRight,
  Check,
  Zap,
  Users,
  GitBranch,
  Shield,
  BarChart3,
  Workflow,
  Star,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WorkForge — Where teams build great products" },
      { name: "description", content: "Plan projects, collaborate in real time, track progress, and deliver faster with WorkForge." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-background/70 border-b border-border">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center">
          <Logo />
          <nav className="hidden md:flex items-center gap-7 ml-12 text-[13.5px] text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
            <a href="#testimonials" className="hover:text-foreground transition">Customers</a>
            <a href="#" className="hover:text-foreground transition">Docs</a>
            <a href="#" className="hover:text-foreground transition">Changelog</a>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/login" className="hidden sm:inline-flex h-9 px-4 items-center text-[13.5px] text-muted-foreground hover:text-foreground transition">
              Login
            </Link>
            <Link
              to="/register"
              className="h-9 px-4 inline-flex items-center gap-1.5 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[13px] font-medium transition"
            >
              Get Started <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden grid-bg">
        <div className="max-w-[1280px] mx-auto px-6 pt-20 pb-28 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
          <div>
            <div className="inline-flex items-center gap-2 h-7 px-3 rounded-full bg-card border border-border text-[11.5px] text-muted-foreground mb-6">
              <Sparkles className="h-3 w-3 text-primary" /> New · AI-powered task automations
            </div>
            <h1 className="text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.05] font-semibold tracking-tight text-foreground">
              Where teams build{" "}
              <span className="bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
                great products
              </span>
            </h1>
            <p className="mt-6 text-[16.5px] text-muted-foreground leading-relaxed max-w-xl">
              Plan projects, manage tasks, collaborate in real-time, and ship faster.
              WorkForge unifies your roadmap, sprints, and team in one premium workspace.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="h-11 px-5 inline-flex items-center gap-2 rounded-[12px] bg-primary hover:bg-primary-glow text-primary-foreground text-[14px] font-medium transition soft-glow"
              >
                Start Free <ArrowRight className="h-4 w-4" />
              </Link>
              <button className="h-11 px-5 inline-flex items-center gap-2 rounded-[12px] bg-card hover:bg-hover border border-border text-[14px] font-medium transition">
                Book a Demo
              </button>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["#7C5CFF", "#4F8CFF", "#22C55E", "#F59E0B", "#06B6D4"].map((c, i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-background"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <div className="text-[12.5px] text-muted-foreground">
                Trusted by <span className="text-foreground font-medium">10,000+</span> teams worldwide
              </div>
            </div>
          </div>

          <ProductMockup />
        </div>
      </section>

      {/* Logos */}
      <section className="border-y border-border bg-surface/40">
        <div className="max-w-[1280px] mx-auto px-6 py-10">
          <p className="text-center text-[11.5px] uppercase tracking-[0.18em] text-muted-foreground/80 mb-6">
            Powering product teams at
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-muted-foreground/70 text-[15px] font-medium tracking-tight">
            {["Acme Corp", "Northwind", "Vercel", "Linear", "Stripe", "Figma", "Notion"].map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">Features</p>
            <h2 className="mt-3 text-[36px] font-semibold tracking-tight">Everything your team needs to ship.</h2>
            <p className="mt-3 text-muted-foreground">
              From planning to delivery, WorkForge gives you the tools to coordinate work without context-switching.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div key={f.title} className="card-surface p-6 hover:bg-hover transition group">
                <div className="h-10 w-10 rounded-[10px] bg-primary/15 text-primary grid place-items-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="text-[16px] font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 border-t border-border bg-surface/40">
        <div className="max-w-[1280px] mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">Why WorkForge</p>
            <h2 className="mt-3 text-[36px] font-semibold tracking-tight">
              Built for speed, designed for focus.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Every interaction is sub-100ms. Every keyboard shortcut is intentional. WorkForge gets out of your way.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                "Real-time collaboration with conflict-free sync",
                "Powerful automations — no code required",
                "Native integrations with GitHub, Slack, Figma",
                "Enterprise-grade SOC 2 & SSO security",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded-md bg-success/15 text-success grid place-items-center mt-0.5">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </div>
                  <span className="text-[14px] text-foreground/90">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card-surface p-2">
            <div className="rounded-[12px] bg-background border border-border p-5 grid grid-cols-2 gap-3">
              <Stat label="Velocity" value="+42%" trend="up" />
              <Stat label="Cycle time" value="-31%" trend="down" />
              <Stat label="On-time delivery" value="94%" />
              <Stat label="Active users" value="12,400" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-[32px] font-semibold tracking-tight max-w-2xl">
            Loved by product teams worldwide.
          </h2>
          <div className="mt-10 grid md:grid-cols-3 gap-4">
            {testimonials.map((t, i) => (
              <div key={i} className="card-surface p-6">
                <div className="flex gap-0.5 text-warning mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-[14px] text-foreground/90 leading-relaxed">"{t.quote}"</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-[11px] font-semibold">
                    {t.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-[13px] font-medium">{t.name}</div>
                    <div className="text-[11.5px] text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-[12px] uppercase tracking-[0.18em] text-primary font-medium">Pricing</p>
            <h2 className="mt-3 text-[36px] font-semibold tracking-tight">Simple, transparent pricing.</h2>
            <p className="mt-3 text-muted-foreground">Start free. Scale when you're ready.</p>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`card-surface p-7 relative ${p.featured ? "border-primary/40 soft-glow" : ""}`}
              >
                {p.featured && (
                  <div className="absolute -top-2.5 left-7 text-[10px] uppercase tracking-wider font-semibold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                    Most popular
                  </div>
                )}
                <h3 className="text-[15px] font-semibold">{p.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-[40px] font-semibold tracking-tight">${p.price}</span>
                  <span className="text-[13px] text-muted-foreground">/user/mo</span>
                </div>
                <p className="text-[13px] text-muted-foreground mt-1">{p.desc}</p>
                <button
                  className={`mt-6 w-full h-10 rounded-[10px] text-[13.5px] font-medium transition ${
                    p.featured
                      ? "bg-primary hover:bg-primary-glow text-primary-foreground"
                      : "bg-card border border-border hover:bg-hover"
                  }`}
                >
                  {p.cta}
                </button>
                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px]">
                      <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      <span className="text-foreground/85">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border">
        <div className="max-w-[900px] mx-auto px-6">
          <div className="card-surface p-12 text-center grid-bg">
            <h2 className="text-[36px] font-semibold tracking-tight">Ready to ship faster?</h2>
            <p className="mt-3 text-muted-foreground">Join 10,000+ teams already building on WorkForge.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/register"
                className="h-11 px-5 inline-flex items-center gap-2 rounded-[12px] bg-primary hover:bg-primary-glow text-primary-foreground text-[14px] font-medium transition soft-glow"
              >
                Start Free <ArrowRight className="h-4 w-4" />
              </Link>
              <button className="h-11 px-5 inline-flex items-center gap-2 rounded-[12px] bg-card hover:bg-hover border border-border text-[14px] font-medium transition">
                Talk to sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-10">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <Logo size="sm" />
          <div className="text-[12px] text-muted-foreground">© 2026 WorkForge, Inc. All rights reserved.</div>
          <div className="flex gap-5 text-[12.5px] text-muted-foreground">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value, trend }: { label: string; value: string; trend?: "up" | "down" }) {
  return (
    <div className="rounded-[10px] bg-card border border-border p-4">
      <div className="text-[11.5px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={`mt-1.5 text-[24px] font-semibold tracking-tight ${trend === "up" ? "text-success" : trend === "down" ? "text-info" : ""}`}>
        {value}
      </div>
    </div>
  );
}

function ProductMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl blur-3xl" />
      <div className="relative card-surface overflow-hidden">
        <div className="h-9 bg-surface border-b border-border flex items-center gap-1.5 px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        </div>
        <div className="grid grid-cols-[140px_1fr] min-h-[340px]">
          <div className="border-r border-border p-3 space-y-1 bg-sidebar/40">
            {["Dashboard", "Projects", "Boards", "Team", "Analytics"].map((l, i) => (
              <div
                key={l}
                className={`h-7 rounded-md px-2.5 flex items-center text-[11px] ${
                  i === 2 ? "bg-primary/15 text-foreground" : "text-muted-foreground"
                }`}
              >
                <span className="h-1 w-1 rounded-full bg-current mr-2 opacity-50" />
                {l}
              </div>
            ))}
          </div>
          <div className="p-4 space-y-3">
            <div className="grid grid-cols-4 gap-2">
              {[
                { v: "24", l: "Active", c: "text-primary" },
                { v: "58", l: "In progress", c: "text-accent" },
                { v: "120", l: "Done", c: "text-success" },
                { v: "16", l: "Team", c: "text-warning" },
              ].map((s) => (
                <div key={s.l} className="rounded-md bg-hover/50 border border-border p-2">
                  <div className={`text-[14px] font-semibold ${s.c}`}>{s.v}</div>
                  <div className="text-[9px] text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
            <div className="rounded-md bg-hover/50 border border-border p-3 h-32 flex items-end gap-1.5">
              {[40, 65, 50, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-primary to-primary-glow"
                  style={{ height: `${h}%`, opacity: 0.4 + h / 200 }}
                />
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Design", "Build", "Ship"].map((l, i) => (
                <div key={l} className="rounded-md bg-hover/50 border border-border p-2">
                  <div className="text-[10px] font-medium">{l}</div>
                  <div className="mt-1.5 h-1 rounded-full bg-border overflow-hidden">
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${[80, 55, 30][i]}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  { icon: Workflow, title: "Project Planning", desc: "Roadmaps, milestones, dependencies. Visualize how every task ladders up to outcomes." },
  { icon: Zap, title: "Realtime Sync", desc: "Live cursors, instant updates, multiplayer editing. Your team always in sync." },
  { icon: GitBranch, title: "Git Integrations", desc: "Auto-link branches, PRs and commits to issues. Status stays accurate, always." },
  { icon: Users, title: "Team Workspaces", desc: "Organize squads, sprints and OKRs. Privacy controls per workspace." },
  { icon: BarChart3, title: "Velocity Analytics", desc: "Burndown, cycle time, throughput. Measure what matters." },
  { icon: Shield, title: "Enterprise Security", desc: "SSO, SCIM, audit logs, data residency. SOC 2 Type II compliant." },
];

const testimonials = [
  { quote: "We replaced four tools with WorkForge. Our team finally has one source of truth.", name: "Sofia Reyes", role: "Head of Product, Northwind" },
  { quote: "The speed is unreal. Every interaction feels instant. Linear-level polish.", name: "Daniel Cho", role: "Engineering Manager, Acme" },
  { quote: "We ship 30% faster since adopting WorkForge. The automations alone pay for it.", name: "Priya Nair", role: "VP Operations, Lumen" },
];

const plans = [
  {
    name: "Starter",
    price: 0,
    desc: "For small teams getting started.",
    cta: "Start free",
    features: ["Up to 10 members", "Unlimited tasks", "3 active projects", "Basic analytics"],
  },
  {
    name: "Pro",
    price: 12,
    desc: "Growing teams that ship daily.",
    cta: "Start 14-day trial",
    featured: true,
    features: ["Unlimited members", "Unlimited projects", "Automations & rules", "Advanced analytics", "Priority support"],
  },
  {
    name: "Enterprise",
    price: 24,
    desc: "Security and scale for orgs.",
    cta: "Contact sales",
    features: ["SSO & SCIM", "Audit logs", "Data residency", "Dedicated CSM", "SLA & 24/7 support"],
  },
];
