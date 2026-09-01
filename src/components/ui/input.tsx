import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, label, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-semibold text-[#44503f]">
            {label}
          </label>
        )}
        <input
          id={inputId}
          type={type}
          className={cn(
            "flex h-11 w-full border border-[#d8e5d4] bg-white px-3 py-2 text-sm text-[#172015] placeholder:text-[#8b9787] focus:outline-none focus:border-[#168238] focus:ring-1 focus:ring-[#168238] disabled:cursor-not-allowed disabled:opacity-50 rounded-[3px] transition-colors",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500",
            className
          )}
          ref={ref}
          {...props}
        />
        {error && <p className="text-xs text-red-600 tracking-wide mt-1">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
