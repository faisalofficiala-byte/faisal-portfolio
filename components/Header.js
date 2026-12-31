"use client";

import { useEffect, useRef, useState } from "react";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    const desktop = window.matchMedia("(min-width: 1024px)");

    function handleResize(event) {
      if (event.matches) setIsOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleResize);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleResize);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-night-line bg-night/85 backdrop-blur-xl">
      <div className="container-site flex h-20 items-center justify-between gap-3">
        <a href="#top" className="flex items-baseline gap-2 rounded-lg">
          <span className="font-display text-2xl font-semibold italic text-brand-soft">
            FB
          </span>
          <span className="hidden text-base font-extrabold tracking-tight text-white min-[420px]:block sm:text-lg">
            {siteConfig.name}
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded text-sm font-semibold text-ink-muted transition hover:text-brand-soft"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !min-h-[2.75rem] !px-5"
          >
            WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-night-line text-white lg:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              <path
                d={isOpen ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!isOpen}
        className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-night-line bg-night lg:hidden"
      >
        <ul className="container-site py-3">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg py-3 font-display text-2xl font-medium text-white hover:text-brand-soft"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
