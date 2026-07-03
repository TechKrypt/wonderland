/**
 * Breadcrumbs — derived automatically from the current route.
 */
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/utils/cn";

const LABELS: Record<string, string> = {
  about: "About",
  projects: "Projects",
  membership: "Membership",
  training: "Training Hub",
  news: "News",
  contact: "Contact",
};

export function Breadcrumbs({ dark = false }: { dark?: boolean }) {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex items-center gap-1.5 text-xs font-medium",
          dark ? "text-navy-300" : "text-muted",
        )}
      >
        <li>
          <Link
            to="/"
            className={cn("inline-flex items-center gap-1 hover:underline", dark && "hover:text-white")}
          >
            <Home aria-hidden className="size-3.5" />
            Home
          </Link>
        </li>
        {segments.map((seg, i) => (
          <li key={seg} className="inline-flex items-center gap-1.5">
            <ChevronRight aria-hidden className="size-3" />
            {i === segments.length - 1 ? (
              <span aria-current="page" className={cn(dark ? "text-white" : "text-navy")}>
                {LABELS[seg] ?? seg}
              </span>
            ) : (
              <Link to={`/${segments.slice(0, i + 1).join("/")}`} className="hover:underline">
                {LABELS[seg] ?? seg}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
