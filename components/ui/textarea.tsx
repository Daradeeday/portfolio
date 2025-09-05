import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "w-full min-h-[120px] rounded-xl bg-[var(--surface-2)] text-[var(--text-1)] px-3 py-2 border border-white/10",
        "placeholder:text-[var(--text-4)] focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
      , className)}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";
export { Textarea };
