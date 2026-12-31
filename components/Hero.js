import Image from "next/image";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="container-site grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="text-lg font-extrabold text-brand-deep">
            {siteConfig.name}
          </p>
          <p className="text-sm font-semibold text-ink-muted">
            {siteConfig.title}
          </p>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-6xl">
            I help roofing companies generate enquiries and quote requests
            through Meta Ads.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
            Facebook and Instagram campaigns with a clear offer, focused ad
            creative and a follow-up plan. You work directly with me, from the
            first message onwards.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Message me on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="#process" className="btn-secondary">
              See how I work
            </a>
          </div>

          <ul className="mt-8 space-y-2 border-l-4 border-brand-soft pl-4 text-sm font-semibold text-ink-muted">
            <li>Certified Digital Marketer, NextGen Digital Skills Academy</li>
            <li>Freelance Meta Ads specialist since January 2025</li>
            <li>{siteConfig.location}</li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div
            className="gable absolute -inset-x-4 -top-10 bottom-6 bg-gradient-to-br from-brand-deep via-brand to-brand-bright"
            aria-hidden="true"
          />
          <svg
            viewBox="0 0 400 100"
            className="absolute -top-14 left-1/2 w-[112%] -translate-x-1/2 text-brand-soft"
            aria-hidden="true"
          >
            <path
              d="M4 96 200 8l196 88"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* The whole photo is shown: it is never cropped or filtered. */}
          <div className="relative mt-12 aspect-[4/5] overflow-hidden rounded-card bg-brand-lavender shadow-lift">
            <Image
              src={siteConfig.photo}
              alt={siteConfig.photoAlt}
              fill
              sizes="(min-width: 640px) 448px, 90vw"
              loading="eager"
              fetchPriority="high"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
