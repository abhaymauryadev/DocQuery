import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => (
    <div className="w-full">
      <input
        ref={ref}
        className={cn(
          "flex h-11 w-full rounded-[var(--radius-pill)] border bg-paper-3 px-3 py-2 text-sm text-ink placeholder:text-faint transition-colors duration-200",
          error
            ? "border-flag focus:border-flag"
            : "border-muted focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
          className,
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs text-flag" role="alert">
          {error}
        </p>
      )}
    </div>
  ),
);
Input.displayName = "Input";
