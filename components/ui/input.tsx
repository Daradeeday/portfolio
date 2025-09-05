import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  className, ...props
}, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-xl bg-[var(--surface-2)] text-[var(--text-1)] px-3 py-2 border border-white/10",
        "placeholder:text-[var(--text-4)] focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
      , className)}
      {...props}
    />
  );
});
Input.displayName = "Input";
export { Input };
