import { useEffect } from "react";
import { createFileRoute, useRouter } from "@tanstack/react-router";

export const Route = createFileRoute("/auth/callback")({
  head: () => ({ meta: [{ title: "Redirecting — WorkForge" }] }),
  component: AuthCallback,
});

function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    router.navigate({ to: "/login" });
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent mx-auto" />
        <p className="mt-4 text-[14px] text-muted-foreground">Redirecting…</p>
      </div>
    </div>
  );
}
