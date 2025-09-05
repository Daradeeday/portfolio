"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "outline";
  asChild?: boolean;
  children?: React.ReactNode;
};

export const Button = React.forwardRef<HTMLButtonElement, Props>(
  ({ className, variant = "primary", asChild, children, ...rest }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-2xl font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-1)] disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
      primary: "text-white btn-primary-bg shadow-soft hover:opacity-95",
      ghost: "ghost text-[var(--text-1)] hover:bg-white/10",
      outline: "bg-transparent border border-white/10 text-[var(--text-1)] hover:bg-white/5",
    } as const;

    const classes = cn(base, variants[variant], className);

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as React.ReactElement, {
        className: cn((children as any).props?.className, classes),
        ...rest,
      });
    }

    return (
      <button ref={ref} className={classes} {...rest}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
