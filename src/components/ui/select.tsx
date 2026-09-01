import React from "react";
import { cn } from "@/lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  label?: string;
  options: { label: string; value: string }[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, label, options, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-semibold text-[#44503f]">
            {label}
          </label>
        )}
        <select
          id={inputId}
          className={cn(
            "flex h-11 w-full border border-[#d8e5d4] bg-white px-3 py-2 text-sm text-[#172015] focus:outline-none focus:border-[#168238] focus:ring-1 focus:ring-[#168238] disabled:cursor-not-allowed disabled:opacity-50 rounded-[3px] transition-colors appearance-none cursor-pointer",
            error && "border-red-500 focus:border-red-500 focus:ring-red-500",
            className
          )}
          ref={ref}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-xs text-red-600 tracking-wide mt-1">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
