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
    <header className="sticky top-0 z-50 border-b border-brand-lavender bg-white/95 backdrop-blur">
      <div className="container-site flex h-20 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2 rounded-lg">
          <svg
            viewBox="0 0 32 32"
            className="hidden h-8 w-8 shrink-0 min-[380px]:block"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="8" fill="#4B0082" />
            <path
              d="M6 19 16 9l10 10"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-base font-extrabold tracking-tight sm:text-lg">
            {siteConfig.name}
          </span>
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded text-sm font-semibold text-ink-muted transition hover:text-brand-deep"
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
            className="btn-primary !min-h-[2.75rem] !px-4"
          >
            WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-lavender text-brand-deep lg:hidden"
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
        className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-brand-lavender bg-white lg:hidden"
      >
        <ul className="container-site py-3">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg py-3 text-base font-semibold hover:text-brand"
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
