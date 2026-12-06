"use client";

import type { ReactNode } from "react";
import MotionLink from "@/components/motion/MotionLink";

const variants = {
  primary: "bg-foreground text-white hover:bg-accent",
  secondary: "border border-border bg-background text-foreground hover:border-foreground/30",
  ghost: "text-foreground hover:text-accent",
  inverse: "bg-white text-foreground hover:bg-white/85",
  "inverse-ghost": "text-white hover:text-white/75",
} as const;

const sizes = {
  md: "h-11 px-5 text-sm",
  sm: "h-9 px-4 text-sm",
} as const;

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <MotionLink
      href={href}
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97, y: 0 }}
      className={`inline-flex items-center justify-center gap-2 group rounded-lg font-medium transition-colors duration-200 [&>svg:last-child]:transition-transform [&>svg:last-child]:duration-200 hover:[&>svg:last-child]:translate-x-0.5 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </MotionLink>
  );
}
