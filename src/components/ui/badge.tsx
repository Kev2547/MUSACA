import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "danger" | "success";
}

export function Badge({ className, variant = "primary", children, ...props }: BadgeProps) {
  const variants = {
    primary: "bg-[#0F4C81] text-white border-[#0F4C81]",
    secondary: "bg-neutral-900 text-white border-neutral-900",
    accent: "bg-[#0284C7] text-white border-[#0284C7]",
    outline: "bg-transparent text-[#0F4C81] border-[#0F4C81]",
    danger: "bg-red-700 text-white border-red-700",
    success: "bg-emerald-700 text-white border-emerald-700",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
