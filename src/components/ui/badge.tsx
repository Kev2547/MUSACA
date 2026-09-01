import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "danger" | "success";
}

export function Badge({ className, variant = "primary", children, ...props }: BadgeProps) {
  const variants = {
    primary: "bg-[#168238] text-white border-[#168238]",
    secondary: "bg-[#172015] text-white border-[#172015]",
    accent: "bg-[#f2d64b] text-[#172015] border-[#f2d64b]",
    outline: "bg-transparent text-[#168238] border-[#168238]",
    danger: "bg-[#e01919] text-white border-[#e01919]",
    success: "bg-[#edf8e7] text-[#0f6429] border-[#b7dfae]",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded-[3px]",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
