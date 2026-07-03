/**
 * ErrorState — friendly error UI used by the route error boundary.
 */
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-24 text-center">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-crimson-50">
        <AlertTriangle aria-hidden className="size-7 text-crimson" />
      </div>
      <h2 className="mt-5 text-xl font-semibold">Something went wrong</h2>
      <p className="mt-2 max-w-sm text-sm text-muted">
        The page could not load. Check your connection and try again.
      </p>
      <Button
        variant="outline"
        size="sm"
        className="mt-6"
        onClick={onRetry ?? (() => window.location.reload())}
      >
        <RotateCcw aria-hidden />
        Try again
      </Button>
    </div>
  );
}
