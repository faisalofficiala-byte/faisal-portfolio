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
      "This website does not show any roofing-client results. The 25 WhatsApp conversations came from a focused Meta Ads test that was not a roofing-client campaign, and the roofing campaigns shown are concepts.",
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
    <section id="about" className="section bg-white">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">About {siteConfig.name}</h2>
          <p className="section-lead">
            I am a freelance digital marketer and Meta Ads expert based in
            Pakistan. My focus is helping roofing companies turn Facebook and
            Instagram advertising into enquiries and quote requests.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">
            My background combines paid advertising, graphic design, social
            media marketing and WhatsApp follow-up. You work with me directly.
          </p>
          <div className="mt-8 rounded-card bg-brand-lavender p-6">
            <h3 className="text-lg font-extrabold text-brand-deep">
              {siteConfig.certification.name}
            </h3>
            <p className="mt-1 font-semibold">{siteConfig.certification.issuer}</p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-extrabold">Experience</h3>
          <ol className="mt-6 border-l-2 border-brand-lavender">
            {siteConfig.experience.map((item) => (
              <li key={item.role} className="relative pb-8 pl-7 last:pb-0">
                <span
                  className="gable absolute -left-[9px] top-1 h-4 w-4 bg-brand"
                  aria-hidden="true"
                />
                <p className="text-sm font-bold text-brand">{item.period}</p>
                <h4 className="mt-1 text-lg font-extrabold">{item.role}</h4>
                <p className="font-semibold text-ink-muted">{item.organisation}</p>
                {item.description && (
                  <p className="mt-2 leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Markets() {
  return (
    <section className="section">
      <div className="container-site">
        <h2 className="section-title">Markets I work with</h2>
        <p className="section-lead">
          I work remotely with roofing companies in these markets. Other
          home-improvement and local service businesses are welcome to ask
          where the fit is relevant.
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {siteConfig.markets.map((market) => (
            <li
              key={market}
              className="rounded-full border border-brand-lavender bg-white px-5 py-3 font-bold text-brand-deep shadow-soft"
            >
              {market}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="section bg-white">
      <div className="container-site max-w-3xl">
        <h2 className="section-title">Frequently asked questions</h2>
        <div className="mt-10 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-brand-lavender bg-paper"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-extrabold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  className="text-2xl text-brand transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-ink-muted">{faq.answer}</p>
            </details>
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
          <div className="on-dark rounded-card bg-gradient-to-br from-brand-deep to-brand p-8 text-white shadow-lift sm:p-14">
            <h2 className="section-title">Let’s talk about your roofing enquiries</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-lavender">
              Send me your company name, service area and the type of work you
              want to quote. We can start from there.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
                  className="btn border-2 border-white text-white hover:bg-white/10"
                >
                  {link.label}
                </ExternalLink>
              ))}
            </div>
            <p className="mt-6 text-sm font-semibold text-brand-lavender">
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
    <footer className="border-t border-brand-lavender bg-white py-10">
      <div className="container-site flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-extrabold">{siteConfig.name}</p>
          <p className="text-sm text-ink-muted">{siteConfig.title}</p>
          <p className="mt-2 text-sm text-ink-muted">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <ExternalLink href={link.href} className="hover:text-brand">
                {link.label}
              </ExternalLink>
            </li>
          ))}
          <li>
            <a href="#top" className="hover:text-brand">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
