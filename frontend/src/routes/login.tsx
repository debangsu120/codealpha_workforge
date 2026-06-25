import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import { ArrowRight, Github, Mail } from "lucide-react";
import apiClient from "@/lib/api";
import { useAuth } from "@/lib/auth/provider";
import { useQueryClient } from "@tanstack/react-query";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — WorkForge" }] }),
  component: Login,
});

function Login() {
  return <AuthLayout mode="login" />;
}

export function AuthLayout({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";
  const router = useRouter();
  const { setSession } = useAuth();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    workspace: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        const { data } = await apiClient.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        setSession({ user: data.user, access_token: data.accessToken, refresh_token: data.refreshToken });
      } else {
        if (form.password !== form.confirmPassword) {
          throw new Error("Passwords do not match");
        }
        const { data } = await apiClient.post("/auth/register", {
          name: form.name,
          email: form.email,
          password: form.password,
        });
        setSession({ user: data.user, access_token: data.accessToken, refresh_token: data.refreshToken });
      }

      queryClient.invalidateQueries();
      router.navigate({ to: "/app/dashboard" });
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handleOAuth(_provider: "google" | "github") {
    setError("OAuth sign in is coming soon");
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background text-foreground">
      <div className="flex flex-col px-6 py-8 lg:px-16">
        <Logo />
        <div className="flex-1 grid place-items-center py-10">
          <div className="w-full max-w-[420px]">
            <h1 className="text-[32px] font-semibold tracking-tight">
              {isLogin ? "Welcome back" : "Create your account"}
            </h1>
            <p className="mt-2 text-[14px] text-muted-foreground">
              {isLogin
                ? "Please log in to continue to your workspace."
                : "Set up your workspace in less than a minute."}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-2.5">
              <SocialBtn icon="google" onClick={() => handleOAuth("google")} />
              <SocialBtn icon="github" onClick={() => handleOAuth("github")} />
            </div>
            <div className="my-6 flex items-center gap-3 text-[11.5px] text-muted-foreground uppercase tracking-wider">
              <div className="h-px flex-1 bg-border" /> or continue with <div className="h-px flex-1 bg-border" />
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-[10px] bg-danger/15 border border-danger/30 text-[13px] text-danger">
                {error}
              </div>
            )}

            <form className="space-y-3.5" onSubmit={handleSubmit}>
              {!isLogin && (
                <Field
                  label="Full name"
                  placeholder="Alex Morgan"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              )}
              <Field
                label="Email address"
                placeholder="alex@workforge.com"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <Field
                label="Password"
                placeholder="••••••••"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
                hint={isLogin ? <a href="#" className="text-[12px] text-primary hover:underline">Forgot password?</a> : undefined}
              />
              {!isLogin && (
                <Field
                  label="Confirm password"
                  placeholder="••••••••"
                  type="password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  required
                />
              )}
              {!isLogin && (
                <Field
                  label="Workspace name"
                  placeholder="Acme Inc"
                  value={form.workspace}
                  onChange={(e) => setForm({ ...form, workspace: e.target.value })}
                  required
                />
              )}

              <label className="flex items-start gap-2.5 text-[12.5px] text-muted-foreground select-none cursor-pointer">
                <input type="checkbox" className="accent-primary mt-0.5 h-3.5 w-3.5" defaultChecked={isLogin} />
                {isLogin
                  ? "Remember me for 30 days"
                  : <>I agree to the <a href="#" className="text-foreground hover:underline">Terms</a> and <a href="#" className="text-foreground hover:underline">Privacy Policy</a>.</>}
              </label>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 w-full h-11 rounded-[10px] bg-primary hover:bg-primary-glow text-primary-foreground text-[14px] font-medium inline-flex items-center justify-center gap-2 transition soft-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Please wait…" : (isLogin ? "Log in" : "Create account")} <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-6 text-center text-[13px] text-muted-foreground">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <Link to={isLogin ? "/register" : "/login"} className="text-primary hover:underline font-medium">
                {isLogin ? "Sign up" : "Log in"}
              </Link>
            </p>
          </div>
        </div>
      </div>

      <div className="hidden lg:flex relative overflow-hidden bg-surface border-l border-border grid-bg">
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="card-surface p-5 max-w-md ml-auto">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center text-[11px] font-semibold">SR</div>
              <div>
                <div className="text-[13px] font-medium">Sofia Reyes</div>
                <div className="text-[11px] text-muted-foreground">Head of Product, Northwind</div>
              </div>
            </div>
            <p className="mt-3 text-[13.5px] text-foreground/90 leading-relaxed">
              "WorkForge is the first project tool that doesn't slow us down. It just gets out of the way."
            </p>
          </div>

          <div className="my-8 grid grid-cols-3 gap-3">
            {[
              { v: "10k+", l: "Teams" },
              { v: "99.99%", l: "Uptime" },
              { v: "<80ms", l: "Sync latency" },
            ].map((s) => (
              <div key={s.l} className="card-surface p-4 text-center">
                <div className="text-[22px] font-semibold tracking-tight text-foreground">{s.v}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-[28px] font-semibold tracking-tight leading-tight">
              Plan together.<br />Build together.<br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Win together.</span>
            </h2>
            <p className="mt-3 text-[14px] text-muted-foreground max-w-md">
              WorkForge helps teams stay organized end-to-end. Faster planning, deeper focus, real-time delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, hint, ...props }: { label: string; hint?: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-[12.5px] font-medium text-foreground">{label}</label>
        {hint}
      </div>
      <input
        {...props}
        className="w-full h-[42px] rounded-[10px] bg-card border border-border px-3.5 text-[13.5px] text-foreground placeholder:text-muted-foreground outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function SocialBtn({ icon, onClick }: { icon: "google" | "github"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="h-11 rounded-[10px] bg-card border border-border hover:bg-hover transition inline-flex items-center justify-center gap-2 text-[13px] font-medium"
    >
      {icon === "github" ? <Github className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
      {icon === "github" ? "GitHub" : "Google"}
    </button>
  );
}
