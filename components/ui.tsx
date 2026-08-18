import Link from "next/link";
import type { LinkField } from "@/lib/content";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "onDark";
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5";
  const variants: Record<string, string> = {
    primary: "bg-brand text-white shadow-sm shadow-brand/20 hover:bg-brand-600",
    secondary: "border border-line bg-white text-ink hover:border-ink/30 hover:bg-soft",
    ghost: "text-ink hover:text-brand",
    onDark: "border border-white/25 bg-white/5 text-white hover:bg-white/15",
  };
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

// Renders primary + optional secondary CTA from a section's fields.
export function CtaRow({
  primary,
  secondary,
  onDark = false,
  className = "",
}: {
  primary?: LinkField | null;
  secondary?: LinkField | null;
  onDark?: boolean;
  className?: string;
}) {
  const p = primary?.href && primary?.label ? primary : null;
  const s = secondary?.href && secondary?.label ? secondary : null;
  if (!p && !s) return null;
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-center ${className}`}>
      {p && (
        <Button href={p.href!} variant="primary">
          {p.label}
        </Button>
      )}
      {s && (
        <Button href={s.href!} variant={onDark ? "onDark" : "secondary"}>
          {s.label}
        </Button>
      )}
    </div>
  );
}

// Split a body string on blank lines into paragraphs.
export function paragraphs(body?: string | null): string[] {
  if (!body) return [];
  return body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}
