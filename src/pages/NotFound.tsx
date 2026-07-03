/**
 * 404 — friendly not-found page.
 */
import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  useSEO("Page Not Found");

  return (
    <section className="flex min-h-[70vh] items-center pt-24">
      <div className="container max-w-xl text-center">
        <p className="font-stat text-7xl font-extrabold text-crimson sm:text-8xl">404</p>
        <h1 className="mt-4 text-display-md">This page wandered off</h1>
        <p className="mt-3 text-muted">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild>
            <Link to="/">
              <Home aria-hidden /> Back Home
            </Link>
          </Button>
          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft aria-hidden /> Go Back
          </Button>
        </div>
      </div>
    </section>
  );
}
