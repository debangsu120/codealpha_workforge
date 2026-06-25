import { createFileRoute } from "@tanstack/react-router";
import { AuthLayout } from "./login";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Sign up — WorkForge" }] }),
  component: () => <AuthLayout mode="register" />,
});
