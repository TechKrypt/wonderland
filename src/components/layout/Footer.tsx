/**
 * Footer — quick links, meeting info, contact, socials, newsletter.
 */
import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, CalendarDays } from "lucide-react";
import { NAV_LINKS, SITE, SOCIALS } from "@/constants/site";
import { useContent } from "@/context/ContentContext";
import { NewsletterForm } from "@/components/shared/NewsletterForm";
import { Logo } from "./Logo";

export function Footer() {
  const { site } = useContent();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-navy-200">
      <div className="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} — home`}>
            <Logo />
            <span className="font-heading text-sm font-semibold text-white">
              Rotaract E-Club
              <span className="block text-xs font-medium text-navy-300">of Wonderland</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            A borderless community of young professionals serving humanity. {site.district}.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-navy-300 transition-colors hover:text-white"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer navigation">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Meeting + contact */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Meetings & Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2.5">
              <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              {site.meeting.day}, {site.meeting.time} — {site.meeting.platform}
            </li>
            <li className="flex gap-2.5">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
            </li>
            <li className="flex gap-2.5">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.phone}</a>
            </li>
            <li className="flex gap-2.5">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              {site.address}
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Newsletter</h3>
          <p className="mt-4 text-sm">Service stories and event invites, once a month. No spam.</p>
          <div className="mt-4">
            <NewsletterForm compact />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-navy-300 sm:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms of Use</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
