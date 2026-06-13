"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BOOKSY_URL, CLINIC, NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-header shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <a
          href="#"
          className="heading-serif text-xl font-medium tracking-tight text-charcoal sm:text-2xl"
        >
          {CLINIC.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal-muted transition-colors hover:text-charcoal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={BOOKSY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden rounded-full px-5 py-2.5 text-sm font-medium text-warm-white sm:inline-flex"
          >
            Umów wizytę
          </a>

          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="inline-flex items-center justify-center rounded-full border border-nude p-2.5 text-charcoal transition-colors hover:bg-powder md:hidden"
            aria-label={isMobileOpen ? "Zamknij menu" : "Otwórz menu"}
          >
            {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="glass-header border-t border-nude/60 md:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4 sm:px-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-charcoal transition-colors hover:bg-powder/60"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BOOKSY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-2 rounded-full px-5 py-3 text-center text-sm font-medium text-warm-white"
            >
              Umów wizytę
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
