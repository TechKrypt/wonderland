/**
 * Navbar — sticky, translucent on scroll, with accessible
 * mobile drawer navigation.
 */
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE } from "@/constants/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Elevate the bar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer on navigation
  useEffect(() => setOpen(false), [pathname]);

  const onHomeHero = pathname === "/" && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-navy-100 bg-surface/90 backdrop-blur-md shadow-sm"
          : "bg-transparent",
      )}
    >
      <nav aria-label="Main navigation" className="container flex h-16 items-center justify-between sm:h-[72px]">
          <Link to="/" aria-label={`${SITE.name} — home`} className="flex items-center">
           <Logo light={onHomeHero} />
         </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    onHomeHero
                      ? "text-navy-100 hover:bg-white/10 hover:text-white"
                      : "text-body hover:bg-navy-100/60 hover:text-navy",
                    isActive && (onHomeHero ? "bg-white/10 text-white" : "bg-crimson-50 text-crimson"),
                  )
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button asChild size="sm">
            <Link to="/membership">Join Us</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn(
            "flex size-10 items-center justify-center rounded-lg lg:hidden",
            onHomeHero && !open ? "text-white" : "text-navy",
          )}
        >
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-navy-100 bg-surface lg:hidden"
          >
            <ul className="container space-y-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-lg px-4 py-2.5 text-sm font-medium text-body hover:bg-navy-100/60",
                        isActive && "bg-crimson-50 text-crimson",
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <Button asChild className="w-full">
                  <Link to="/membership">Join Us</Link>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
