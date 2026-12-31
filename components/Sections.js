import Image from "next/image";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site-config";

const problems = [
  {
    title: "Ads without a clear offer",
    text: "A photo of a finished roof does not tell a homeowner what to ask for, or why to ask now.",
  },
  {
    title: "Reaching the wrong people",
    text: "Enquiries from outside your service area, or for work you do not offer, take time away from real quotes.",
  },
  {
    title: "Attention with no next step",
    text: "Likes and views are not quote requests. People need a simple, obvious way to get in touch.",
  },
  {
    title: "Slow or inconsistent follow-up",
    text: "While you are on a roof, a new enquiry can sit unanswered and the homeowner may contact someone else.",
  },
];

const concepts = [
  {
    id: "replacement",
    title: "Roof replacement quote campaign",
    headline: "Is your roof due for replacement?",
    button: "Request a quote",
    details: [
      ["Goal", "Quote requests from homeowners planning a replacement."],
      ["Audience idea", "Adults within your chosen service area."],
      ["Creative idea", "Your own project photos with a short list of warning signs."],
      ["Follow-up", "Confirm the address, roof concern and preferred contact time."],
    ],
  },
  {
    id: "inspection",
    title: "Roof inspection campaign",
    headline: "Seen a leak or storm damage?",
    button: "Book an inspection",
    details: [
      ["Goal", "Inspection enquiries from people with a current concern."],
      ["Audience idea", "Local adults, timed around seasonal weather."],
      ["Creative idea", "A simple video or graphic showing what an inspection checks."],
      ["Follow-up", "Reply with available times and ask for a photo of the problem."],
    ],
  },
];

const steps = [
  {
    title: "Audit",
    text: "I audit your current ads, offer, profile and follow-up process to find the gaps.",
  },
  {
    title: "Build",
    text: "We agree the offer, then I build the audience, ad creative and campaign structure.",
  },
  {
    title: "Launch and test",
    text: "I launch the campaign and test messages and creative to see what draws suitable enquiries.",
  },
  {
    title: "Review and improve",
    text: "We review the enquiries together, improve the campaign and strengthen follow-up.",
  },
];

function ConceptArt({ headline, button }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-deep via-brand to-brand-bright p-6 text-white">
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-14 h-44 w-44 rounded-full border-[22px] border-brand-soft/35"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-brand-soft/25 blur-2xl"
      />
      <p className="relative font-display text-3xl font-semibold italic leading-tight">
        {headline}
      </p>
      <span className="relative mt-5 inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-night">
        {button}
      </span>
    </div>
  );
}

export function ProofStrip() {
  return (
    <section aria-label="Verified experience" className="border-b border-night-line">
      <ul className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.proofPoints.map((point, index) => (
          <li key={point.label}>
            <Reveal delay={index * 0.1}>
              <p className="font-display text-5xl font-semibold italic text-brand-soft">
                {point.value}
              </p>
              <p className="mt-2 font-bold text-white">{point.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {point.note}
              </p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Problem() {
  return (
    <section className="section">
      <div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">The problem</p>
          <h2 className="section-title">
            Good roofing work does not automatically bring <em>enquiries</em>
          </h2>
          <p className="section-lead">
            Posting now and then or boosting a post can leave gaps between a
            homeowner seeing your company and asking for a quote.
          </p>
        </Reveal>
        <ul className="divide-y divide-night-line border-y border-night-line">
          {problems.map((problem, index) => (
            <li key={problem.title}>
              <Reveal delay={index * 0.08} y={24}>
                <div className="group flex gap-6 py-7 transition duration-300 hover:pl-2">
                  <span className="font-display text-xl font-semibold italic text-brand-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-white">
                      {problem.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-ink-muted">
                      {problem.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Services</p>
          <h2 className="section-title">
            What I bring to your <em>roofing company.</em>
          </h2>
          <p className="section-lead">
            Three services, one aim: turning attention into enquiries you can
            follow up.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {siteConfig.services.map((service, index) => {
            const featured = index === siteConfig.services.length - 1;
            return (
              <Reveal key={service.id} delay={index * 0.12} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-card border p-7 transition duration-500 hover:-translate-y-2 sm:p-8 ${
                    featured
                      ? "border-brand-bright bg-gradient-to-b from-brand to-brand-deep shadow-glow"
                      : "border-night-line bg-night-card/80 shadow-soft hover:border-brand-soft/60"
                  }`}
                >
                  <p
                    className={`font-display text-2xl font-semibold italic ${
                      featured ? "text-brand-lavender" : "text-brand-soft"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-14 font-display text-3xl font-semibold leading-tight text-white">
                    {service.title}
                  </h3>
                  <p
                    className={`mt-4 leading-relaxed ${
                      featured ? "text-brand-lavender" : "text-ink-muted"
                    }`}
                  >
                    {service.summary}
                  </p>
                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                    {service.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm font-semibold text-white"
                      >
                        <span aria-hidden="true" className="text-brand-soft">
                          ✦
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="section">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Proof and concepts</p>
          <h2 className="section-title">
            Selected proof and <em>concept work</em>
          </h2>
          <p className="section-lead">
            What I have done is kept separate from ideas I have designed for
            roofing.
          </p>
        </Reveal>

        <Reveal className="mt-14">
          <article className="card transition duration-500 hover:border-brand-soft/60">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div>
                <p className="eyebrow">Real client result · Education</p>
                <h3 className="mt-4 font-display text-4xl font-semibold leading-tight text-white">
                  339 conversations for <em className="italic text-brand-soft">Al Raza Academy</em>
                </h3>
                <p className="mt-4 leading-relaxed text-ink-muted">
                  One Meta Ads campaign for this education client started 339
                  messaging conversations at PKR 3.27 each. It is an
                  admissions result, not a roofing result, and it does not
                  predict results for your business. It shows the same
                  campaign discipline I bring to roofing enquiries: a clear
                  offer, a simple way to message, and consistent follow-up.
                </p>
                <p className="mt-4 leading-relaxed text-ink-muted">
                  Across my work, including as Admission Manager at an NDA
                  Digital Skills franchise academy since July 2025, I have
                  generated thousands of leads through paid marketing and
                  organic marketing, managing thousands of rupees in ad
                  spend.
                </p>
                <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
                  {[
                    ["339", "Messaging conversations started"],
                    ["PKR 3.27", "Cost per conversation"],
                    ["PKR 1,108.89", "Amount spent"],
                    ["13,766", "Reach · 19,043 impressions"],
                  ].map(([value, label]) => (
                    <div key={label} className="border-t border-night-line pt-4">
                      <dt className="sr-only">{label}</dt>
                      <dd className="font-display text-3xl font-semibold italic text-brand-soft">
                        {value}
                      </dd>
                      <dd className="mt-1 text-sm font-semibold text-ink-muted">
                        {label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <figure className="mx-auto w-full max-w-sm">
                <div className="overflow-hidden rounded-2xl border border-brand-soft/40 bg-white shadow-lift">
                  <Image
                    src="/images/ad-result.png"
                    alt="Meta Ads results screenshot for the Al Raza Academy campaign: 339 messaging conversations started, PKR 3.27 cost per messaging conversation, PKR 1,108.89 amount spent, 13,766 reach and 19,043 impressions"
                    width={527}
                    height={603}
                    sizes="(min-width: 1024px) 384px, 90vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm text-ink-muted">
                  Actual campaign results from Meta Ads Manager.
                </figcaption>
              </figure>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="card h-full transition duration-500 hover:-translate-y-1.5 hover:border-brand-soft/60">
              <p className="eyebrow">Research experience</p>
              <h3 className="mt-4 font-display text-3xl font-semibold text-white">
                50 international local businesses reviewed
              </h3>
              <p className="mt-3 leading-relaxed text-ink-muted">
                I researched gaps in their digital presence and lead
                generation. These businesses were research subjects, not
                clients.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.12} className="h-full">
            <article className="card h-full transition duration-500 hover:-translate-y-1.5 hover:border-brand-soft/60">
              <p className="eyebrow">Admissions marketing</p>
              <h3 className="mt-4 font-display text-3xl font-semibold text-white">
                Thousands of leads, paid and organic
              </h3>
              <p className="mt-3 leading-relaxed text-ink-muted">
                As Admission Manager at an NDA Digital Skills franchise
                academy since July 2025, I run admissions marketing and
                WhatsApp follow-up, part of generating thousands of leads
                through paid and organic marketing.
              </p>
            </article>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {concepts.map((concept, index) => (
            <Reveal key={concept.id} delay={index * 0.12} className="h-full">
              <article className="card h-full transition duration-500 hover:-translate-y-1.5 hover:border-brand-soft/60">
                <p className="inline-block rounded-full border border-brand-soft/50 px-4 py-1.5 text-sm font-bold text-brand-soft">
                  Concept campaign
                </p>
                <h3 className="mb-6 mt-5 font-display text-3xl font-semibold text-white">
                  {concept.title}
                </h3>
                <ConceptArt headline={concept.headline} button={concept.button} />
                <dl className="mt-7 space-y-4">
                  {concept.details.map(([term, description]) => (
                    <div key={term} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-4">
                      <dt className="font-extrabold text-white">{term}</dt>
                      <dd className="leading-relaxed text-ink-muted">
                        {description}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="section border-y border-night-line bg-night-panel/60">
      <div className="container-site">
        <Reveal>
          <p className="eyebrow">Process</p>
          <h2 className="section-title">
            My four-step <em>working process</em>
          </h2>
        </Reveal>
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 0.1} className="h-full">
                <div className="h-full rounded-card border border-night-line bg-night-card/80 p-7 transition duration-500 hover:-translate-y-2 hover:border-brand-soft/60">
                  <span className="font-display text-4xl font-semibold italic text-brand-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-10 font-display text-2xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-muted">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
