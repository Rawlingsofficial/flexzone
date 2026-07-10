import Link from "next/link";

export function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  // Yellow-on-white fails WCAG AA (BRAND.md) — CRATE is only yellow on dark.
  const trevoColor = variant === "dark" ? "text-white" : "text-ink";
  const crateColor = variant === "dark" ? "text-brand" : "text-ink";

  return (
    <Link
      href="/"
      className={`font-heading text-2xl font-bold uppercase tracking-tight ${className}`}
      aria-label="Trevo Crate — Home"
    >
      <span className={trevoColor}>Trevo</span>{" "}
      <span className={crateColor}>Crate</span>
    </Link>
  );
}
