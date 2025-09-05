"use client";
import { cn } from "@/lib/utils";

type Props = {
  selected?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  "aria-pressed"?: boolean;
};
export default function Chip({ selected, children, onClick, className, ...rest }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-3 py-1.5 rounded-full border text-sm transition",
        selected ? "bg-white/20 text-white border-white/30" : "bg-white/5 text-[var(--text-2)] border-white/10 hover:bg-white/10",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
