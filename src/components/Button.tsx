import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "onDark" | "onDarkOutline";

/**
 * Bütün düymələr eyni "səs"lə cavab verir: hover-də fon dəyişir, ox sağa sürüşür (`arrowClass`).
 * Basanda düymə azca kiçilir. Reduced motion-da yalnız rəng qalır.
 */
const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold whitespace-nowrap transition-[background-color,border-color,color,scale] duration-200 ease-out active:scale-[0.98] motion-reduce:active:scale-100";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest-800 text-cream hover:bg-forest-950",
  secondary:
    "border border-forest-800/25 bg-transparent text-forest-800 hover:border-forest-800 hover:bg-forest-800 hover:text-cream",
  onDark: "border border-transparent bg-cream text-forest-900 hover:bg-orange-500 hover:text-forest-950",
  onDarkOutline: "border border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-forest-900",
};

/** Düymə daxilindəki oxun hover hərəkəti. */
export const arrowClass = "transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0";

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

export function ButtonLink({ href, variant = "primary", children, className = "" }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
