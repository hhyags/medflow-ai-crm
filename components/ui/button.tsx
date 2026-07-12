import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-med-600 text-white hover:bg-med-700 focus:ring-cyan-200",
  secondary: "bg-heal-600 text-white hover:bg-heal-700 focus:ring-emerald-200",
  outline: "border border-cyan-200 bg-white text-med-800 hover:bg-cyan-50 focus:ring-cyan-200",
  ghost: "bg-transparent text-slate-700 hover:bg-cyan-50 focus:ring-cyan-200",
  danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-200",
};

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function Button({ className, variant = "primary", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-2xl px-5 py-2.5 text-sm font-bold transition-colors duration-200 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
