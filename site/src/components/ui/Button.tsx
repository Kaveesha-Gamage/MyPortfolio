import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

/*
 * Primary: terracotta (#9D604B) with stone text. The label is 19px bold so it meets WCAG large-text contrast
 * (4.0:1). Hover deepens to earth brown (8.0:1).
 */
const styles: Record<Variant, string> = {
  primary:
    "bg-terra text-paper text-[1.1875rem] font-bold hover:bg-earth shadow-[0_10px_22px_-14px_rgba(157,96,75,0.75)] hover:shadow-[0_14px_26px_-14px_rgba(84,61,53,0.7)]",
  secondary: "border border-charcoal text-charcoal font-medium hover:bg-charcoal hover:text-paper",
  ghost: "text-earth font-medium hover:text-charcoal",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  download?: boolean;
  className?: string;
  ariaLabel?: string;
};

export function ButtonLink({ href, children, variant = "primary", external, download, className, ariaLabel }: Props) {
  const cls = `group inline-flex h-12 items-center justify-center gap-2.5 rounded-[2px] px-6 text-[0.95rem] transition-[background-color,color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className ?? ""}`;
  if (external || download) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

/** Technology / skill tag. "accent" uses a terracotta tint; text stays earth brown for legibility. */
export function Tag({ children, tone = "default" }: { children: ReactNode; tone?: "default" | "accent" }) {
  return (
    <span
      className={`inline-flex items-center rounded-[2px] border px-2.5 py-1.5 text-[0.78rem] leading-none font-medium tracking-[0.01em] transition-colors duration-300 ${
        tone === "accent"
          ? "border-terra/45 bg-terra/10 text-earth"
          : "border-line bg-paper/60 text-earth hover:border-terra/50"
      }`}
    >
      {children}
    </span>
  );
}
