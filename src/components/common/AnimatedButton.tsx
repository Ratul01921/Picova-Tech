import { ReactNode } from "react";
import Link from "next/link";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { cn } from "@/lib/utils";

interface AnimatedButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
}

export function AnimatedButton({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: AnimatedButtonProps) {
  const styles = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 sm:text-base",
    variant === "primary"
      ? "bg-gradient-to-r from-[#2563EB] to-[#16D9E8] text-white shadow-[0_14px_38px_rgba(37,99,235,0.34)] hover:brightness-110"
      : "border border-white/15 bg-white/[0.03] text-ink-soft backdrop-blur-sm hover:border-cyan/45 hover:bg-white/[0.07] hover:text-white",
    className
  );

  const inner = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={styles}>
      {children}
    </a>
  ) : (
    <Link href={href} className={styles}>
      {children}
    </Link>
  );

  return variant === "primary" ? <MagneticButton>{inner}</MagneticButton> : inner;
}
