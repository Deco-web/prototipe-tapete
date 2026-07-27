import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline-light";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-brand-green text-white hover:bg-brand-green-dim disabled:opacity-50",
  secondary:
    "border border-ink/20 text-ink hover:border-ink/60 disabled:opacity-50",
  ghost: "text-ink hover:text-brand-green disabled:opacity-50",
  "outline-light":
    "border border-white/40 text-white hover:border-white disabled:opacity-50",
};

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button className={cn(BASE, VARIANT_CLASSES[variant], className)} {...props} />
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

export function ButtonLink({ href, variant = "primary", className, children }: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(BASE, VARIANT_CLASSES[variant], className)}>
      {children}
    </Link>
  );
}
