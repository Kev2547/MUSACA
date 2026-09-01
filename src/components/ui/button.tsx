import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "accent";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#168238] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-[3px] border border-transparent cursor-pointer tracking-wide text-xs";

    const variants = {
      primary: "bg-[#168238] text-white hover:bg-[#0f6429] border-[#168238] active:bg-[#0a4d1f] shadow-sm shadow-green-900/10",
      secondary: "bg-[#172015] text-white hover:bg-[#0f1710] border-[#172015]",
      accent: "bg-[#f2d64b] text-[#172015] hover:bg-[#e8ca32] border-[#f2d64b]",
      outline: "bg-transparent text-[#168238] border-[#168238] hover:bg-[#168238] hover:text-white",
      ghost: "bg-transparent text-[#44503f] hover:bg-[#edf8e7] hover:text-[#172015] border-transparent",
      danger: "bg-red-600 text-white hover:bg-red-700 border-red-600",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs",
      md: "px-5 py-2.5 text-xs",
      lg: "px-7 py-3.5 text-sm",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
