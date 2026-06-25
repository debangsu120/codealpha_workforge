import { Link } from "@tanstack/react-router";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const dim = size === "lg" ? "h-9 w-9" : size === "sm" ? "h-6 w-6" : "h-8 w-8";
  const text = size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-lg";
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <div
        className={`${dim} rounded-[10px] bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center soft-glow transition-transform group-hover:scale-105`}
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-1/2 w-1/2 text-white">
          <path d="M4 4l4 16 4-10 4 10 4-16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <span className={`${text} font-semibold tracking-tight text-foreground`}>WorkForge</span>
    </Link>
  );
}
