import Image from "next/image";
import Reveal from "@/components/Reveal";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

const faqs = [
  {
    question: "Do you guarantee leads or sales?",
    answer:
      "No. Results depend on things such as your offer, service area, budget, competition, season and follow-up. I can plan, test and improve campaigns, but I cannot promise enquiries, bookings or revenue.",
  },
  {
    question: "Have you produced results for roofing clients?",
    answer:
      "This website does not show any roofing-client results yet. The real result shown, 339 messaging conversations at PKR 3.27 each, is from an education client campaign for Al Raza Academy, and the roofing campaigns shown are clearly labelled concepts. My lead-generation experience also includes thousands of leads generated through paid and organic marketing in admissions work.",
  },
  {
    question: "How much does it cost?",
    answer:
      "No fixed price is listed here because the work depends on what you need. Message me to discuss the scope, my fee and your advertising budget before deciding.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "Your service area, the roofing work you want more enquiries for, any current ads or pages, project photos you have permission to use, and how you handle new enquiries.",
  },
  {
    question: "Can you work with a company outside Pakistan?",
    answer:
      "Yes. I work remotely with international clients. We can agree suitable times and communication arrangements around your time zone.",
  },
  {
    question: "Are you an agency?",
    answer:
      "No. I am a personal freelancer, so you discuss and plan the work directly with me.",
  },
];

const socialLinks = [
  { label: "Facebook Page", href: siteConfig.facebookUrl },
  { label: "Blog", href: siteConfig.websiteUrl },
].filter((link) => link.href);

function ExternalLink({ href, className, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="section-title">
            About <em>{siteConfig.name}</em>
          </h2>
          <p className="section-lead">
            I am a freelance digital marketer and Meta Ads expert based in
            Pakistan. My focus is helping roofing companies turn Facebook and
            Instagram advertising into enquiries and quote requests.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">
            My background combines paid advertising, graphic design, social
            media marketing and WhatsApp follow-up. I have generated thousands
            of leads through paid marketing and organic marketing, managing
            thousands of rupees in ad spend, including as Admission Manager
            at an NDA Digital Skills franchise academy since July 2025. You
            work with me directly.
          </p>

          {/* Clean frame only: the photo itself is shown whole and unaltered. */}
          <div className="relative mt-10 aspect-square max-w-sm overflow-hidden rounded-card border border-brand-soft/40 bg-brand-deep shadow-lift">
            <Image
              src={siteConfig.photo}
              alt={siteConfig.photoAlt}
              fill
              sizes="(min-width: 640px) 448px, 90vw"
              className="object-contain object-bottom"
            />
          </div>

          <div className="mt-8 max-w-md rounded-card border border-night-line bg-night-card/80 p-6">
            <h3 className="font-display text-xl font-semibold italic text-brand-soft">
              {siteConfig.certification.name}
            </h3>
            <p className="mt-1 font-semibold text-white">
              {siteConfig.certification.issuer}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <h3 className="font-display text-3xl font-semibold text-white">
            Experience
          </h3>
          <ol className="mt-8 border-l border-night-line">
            {siteConfig.experience.map((item) => (
              <li key={item.role} className="relative pb-10 pl-8 last:pb-0">
                <span
                  className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rotate-45 bg-brand-bright"
                  aria-hidden="true"
                />
                <p className="font-display text-lg font-semibold italic text-brand-soft">
                  {item.period}
                </p>
                <h4 className="mt-1 text-lg font-extrabold text-white">
                  {item.role}
                </h4>
                <p className="font-semibold text-ink-muted">
                  {item.organisation}
                </p>
                {item.description && (
                  <p className="mt-2 leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function Markets() {
  return (
    <section className="section border-y border-night-line bg-night-panel/60">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Markets</p>
          <h2 className="section-title">
            Markets I <em>work with</em>
          </h2>
          <p className="section-lead">
            I work remotely with roofing companies in these markets. Other
            home-improvement and local service businesses are welcome to ask
            where the fit is relevant.
          </p>
        </Reveal>
        <ul className="mt-12 flex flex-wrap gap-3">
          {siteConfig.markets.map((market, index) => (
            <li key={market}>
              <Reveal delay={index * 0.06} y={18}>
                <span className="block rounded-full border border-night-line bg-night-card px-6 py-3.5 font-display text-lg font-medium italic text-white transition duration-300 hover:-translate-y-1 hover:border-brand-soft hover:text-brand-soft">
                  {market}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="container-site max-w-4xl">
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title">
            Frequently asked <em>questions</em>
          </h2>
        </Reveal>
        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 0.06} y={22}>
              <details className="group rounded-2xl border border-night-line bg-night-card/80 transition hover:border-brand-soft/50">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-6 font-display text-xl font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    className="shrink-0 text-3xl font-light text-brand-soft transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-ink-muted">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-site">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-deep via-brand to-brand-bright p-8 shadow-glow sm:p-14 lg:p-16">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-20 h-72 w-72 rounded-full border-[30px] border-white/10"
            />
            <p className="eyebrow !text-brand-lavender">Contact</p>
            <h2 className="relative mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.04] text-white sm:text-6xl">
              Let’s talk about your{" "}
              <em className="italic text-brand-lavender">roofing enquiries</em>
            </h2>
            <p className="relative mt-6 max-w-2xl text-lg leading-relaxed text-brand-lavender">
              Send me your company name, service area and the type of work you
              want to quote. We can start from there.
            </p>
            <div className="relative mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ExternalLink href={getWhatsAppUrl()} className="btn-light">
                Message me on WhatsApp
              </ExternalLink>
              {siteConfig.email && (
                <a href={`mailto:${siteConfig.email}`} className="btn-light">
                  Email me
                </a>
              )}
              {socialLinks.map((link) => (
                <ExternalLink
                  key={link.label}
                  href={link.href}
                  className="btn border border-white/60 text-white hover:bg-white/10"
                >
                  {link.label}
                </ExternalLink>
              ))}
            </div>
            <p className="relative mt-7 text-sm font-semibold text-brand-lavender">
              WhatsApp: +92 301 1456123
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-night-line py-12">
      <div className="container-site flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-3xl font-semibold italic text-white">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{siteConfig.title}</p>
          <p className="mt-3 text-sm text-ink-muted">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <ExternalLink href={link.href} className="text-ink-muted hover:text-brand-soft">
                {link.label}
              </ExternalLink>
            </li>
          ))}
          <li>
            <a href="#top" className="text-ink-muted hover:text-brand-soft">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
