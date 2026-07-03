import { cn } from "@/utils/cn";

/** Loading skeleton block. */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("animate-pulse rounded-xl bg-navy-100", className)} {...props} />;
}

export { Skeleton };
