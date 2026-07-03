/**
 * Layout — app shell: skip link, navbar, routed content, footer.
 * Suspense here powers route-level code splitting.
 */
import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PageSkeleton } from "./PageSkeleton";
import { useScrollToTop } from "@/hooks/useScrollToTop";

export function Layout() {
  useScrollToTop();

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
