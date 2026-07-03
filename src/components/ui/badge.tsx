import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        crimson: "bg-crimson-50 text-crimson-700",
        navy: "bg-navy-100 text-navy-800",
        gold: "bg-gold/15 text-gold-dark",
        success: "bg-green-50 text-success",
        outline: "border border-navy-200 text-muted",
      },
    },
    defaultVariants: { variant: "crimson" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
