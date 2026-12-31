"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

const arcCards = [
  {
    title: "Meta Ads",
    text: "Facebook and Instagram campaigns, managed end to end.",
    rotate: -11,
    y: 44,
    className: "from-brand-deep to-brand",
  },
  {
    title: "Quote requests",
    text: "A clear offer and a simple way for homeowners to enquire.",
    rotate: -5.5,
    y: 14,
    className: "from-brand to-brand-bright",
  },
  { photo: true, rotate: 0, y: 0 },
  {
    title: "Ad creative",
    text: "Creative and messaging shaped around the work you quote.",
    rotate: 5.5,
    y: 14,
    className: "from-brand-bright to-brand-soft",
  },
  {
    title: "Follow-up",
    text: "Reply guidance so new enquiries do not go cold.",
    rotate: 11,
    y: 44,
    className: "from-brand to-brand-deep",
  },
];

const marqueeItems = [
  "Meta Ads",
  "Lead generation",
  "Quote requests",
  "Ad creative",
  "Follow-up direction",
  "Roofing companies",
];

function HeadlineLine({ children, delay, reduceMotion }) {
  return (
    <span className="block overflow-hidden pb-1">
      <motion.span
        className="block"
        initial={reduceMotion ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const arcY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 56]);
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute left-1/2 top-24 h-[30rem] w-[54rem] max-w-none -translate-x-1/2 rounded-full bg-brand/25 blur-[130px]"
      />

      <div className="container-site relative pb-10 pt-16 text-center sm:pt-24">
        <motion.p
          className="eyebrow"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {siteConfig.name} · {siteConfig.title}
        </motion.p>

        <h1 className="mx-auto mt-6 max-w-6xl font-display text-[2.9rem] font-semibold leading-[0.98] tracking-tight text-white sm:text-7xl lg:text-8xl xl:text-[7.5rem]">
          <HeadlineLine delay={0.08} reduceMotion={reduceMotion}>
            Roofing enquiries,
          </HeadlineLine>
          <HeadlineLine delay={0.2} reduceMotion={reduceMotion}>
            not just <em className="italic text-brand-soft">impressions.</em>
          </HeadlineLine>
        </h1>

        <motion.p
          className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-muted"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42 }}
        >
          I help roofing companies generate enquiries and quote requests
          through Meta Ads: a clear offer, focused ad creative and a
          follow-up plan. You work directly with me, from the first message
          onwards.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
        >
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-purple w-full sm:w-auto"
          >
            Message me on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href="#services" className="btn-secondary w-full sm:w-auto">
            See what I do
          </a>
        </motion.div>

        <motion.ul
          className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm font-semibold text-ink-muted"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <li>Certified Digital Marketer, NextGen Digital Skills Academy</li>
          <li>Freelance Meta Ads specialist since January 2025</li>
          <li>{siteConfig.location}</li>
        </motion.ul>
      </div>

      {/* Fan of tilted cards, photo in the centre. The photo is shown whole:
          never cropped, stretched or filtered. */}
      <motion.div
        style={{ y: arcY }}
        className="relative mx-auto flex max-w-6xl items-end justify-center px-2 pb-16 pt-6 sm:pb-20"
        aria-label="What I help roofing companies with"
      >
        {arcCards.map((card, index) => (
          <motion.div
            key={card.title || "photo"}
            className={`relative shrink-0 ${index > 0 ? "-ml-8 sm:-ml-10 lg:-ml-12" : ""} ${
              card.photo ? "z-20" : "z-10"
            }`}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 90, rotate: 0 }
            }
            animate={{ opacity: 1, y: card.y, rotate: card.rotate }}
            transition={{
              duration: 0.9,
              delay: 0.55 + index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={
              reduceMotion
                ? undefined
                : { y: card.y - 18, rotate: 0, zIndex: 30, transition: { duration: 0.35 } }
            }
          >
            {card.photo ? (
              <div className="relative aspect-square w-48 overflow-hidden rounded-[1.4rem] border border-brand-soft/40 bg-brand-deep shadow-lift sm:w-64 lg:w-80">
                <Image
                  src={siteConfig.photo}
                  alt={siteConfig.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 288px, (min-width: 640px) 240px, 176px"
                  loading="eager"
                  fetchPriority="high"
                  className="object-contain object-bottom"
                />
              </div>
            ) : (
              <div
                className={`flex aspect-[4/5] w-36 flex-col justify-end rounded-[1.4rem] border border-white/15 bg-gradient-to-br p-4 shadow-soft sm:w-52 sm:p-6 lg:w-64 ${card.className}`}
              >
                <p className="font-display text-xl font-semibold leading-tight text-white sm:text-3xl">
                  {card.title}
                </p>
                <p className="mt-2 hidden text-sm leading-relaxed text-brand-lavender sm:block">
                  {card.text}
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      <div
        aria-hidden="true"
        className="relative -rotate-1 overflow-hidden border-y border-brand-soft/30 bg-brand-deep/70 py-3.5"
      >
        <div className="flex w-max animate-marquee gap-0 whitespace-nowrap">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              className="flex items-center font-display text-lg italic text-brand-lavender sm:text-xl"
            >
              {marqueeItems.map((item) => (
                <span key={item} className="flex items-center">
                  <span className="px-5">{item}</span>
                  <span className="text-brand-soft">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
