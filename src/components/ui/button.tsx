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
      "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-none border border-transparent cursor-pointer tracking-wide uppercase text-xs";

    const variants = {
      primary: "bg-[#0F4C81] text-white hover:bg-[#0A365C] border-[#0F4C81] active:bg-[#082A48]",
      secondary: "bg-neutral-900 text-white hover:bg-black border-neutral-900",
      accent: "bg-[#0284C7] text-white hover:bg-[#0369A1] border-[#0284C7]",
      outline: "bg-transparent text-[#0F4C81] border-[#0F4C81] hover:bg-[#0F4C81] hover:text-white",
      ghost: "bg-transparent text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 border-transparent",
      danger: "bg-red-600 text-white hover:bg-red-700 border-red-600",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs tracking-wider",
      md: "px-5 py-2.5 text-xs tracking-widest font-semibold",
      lg: "px-7 py-3.5 text-sm tracking-widest font-bold",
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
