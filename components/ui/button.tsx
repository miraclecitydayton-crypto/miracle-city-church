import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline";
  size?: "default" | "lg";
  asChild?: boolean;
}

export function Button({ className, variant="default", size="default", asChild, ...props }: ButtonProps) {
  const Comp: any = asChild ? "a" : "button";
  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "bg-foreground text-background hover:opacity-90",
        variant === "secondary" && "bg-white/10 text-white hover:bg-white/20",
        variant === "outline" && "border border-border bg-transparent hover:bg-muted",
        size === "default" && "h-10 px-4 py-2",
        size === "lg" && "h-12 px-6 py-3 text-base",
        className
      )}
      {...props}
    />
  );
}
