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

function ConceptArt({ headline, button, id }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand-deep to-brand-bright p-5 text-white">
      <svg viewBox="0 0 320 150" className="w-full" aria-hidden="true">
        <circle cx="262" cy="38" r="22" fill="#B56CFF" />
        <path d="M58 82 160 24l102 58v56H58z" fill="#EDE2FF" />
        <path
          d="M34 90 160 18l126 72"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {id === "replacement" ? (
          <path
            d="M100 80h120M82 96h156M100 80v16M140 80v16M180 80v16M220 80v16M120 96v16M160 96v16M200 96v16M82 112h156"
            stroke="#8B2BE2"
            strokeWidth="3"
            fill="none"
          />
        ) : (
          <>
            <circle cx="160" cy="92" r="24" fill="#FFFFFF" stroke="#6A0DAD" strokeWidth="7" />
            <path d="m178 110 24 22" stroke="#6A0DAD" strokeWidth="9" strokeLinecap="round" />
          </>
        )}
      </svg>
      <p className="mt-4 text-xl font-extrabold leading-snug">{headline}</p>
      <span className="mt-3 inline-block rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-deep">
        {button}
      </span>
    </div>
  );
}

export function ProofStrip() {
  return (
    <section aria-label="Verified experience" className="on-dark bg-brand-deep text-white">
      <ul className="container-site grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.proofPoints.map((point) => (
          <li key={point.label} className="border-l-2 border-brand-soft pl-4">
            <p className="text-3xl font-extrabold">{point.value}</p>
            <p className="mt-1 font-bold">{point.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-brand-lavender">
              {point.note}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Problem() {
  return (
    <section className="section">
      <div className="container-site grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="section-title">
            Good roofing work does not automatically bring enquiries
          </h2>
          <p className="section-lead">
            Posting now and then or boosting a post can leave gaps between a
            homeowner seeing your company and asking for a quote.
          </p>
        </div>
        <ul className="divide-y divide-brand-lavender border-y border-brand-lavender">
          {problems.map((problem) => (
            <li key={problem.title} className="py-6">
              <h3 className="text-lg font-extrabold">{problem.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{problem.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="section bg-white">
      <div className="container-site">
        <h2 className="section-title">Three services for roofing companies</h2>
        <p className="section-lead">
          Each one supports the same aim: turning attention into enquiries you
          can follow up.
        </p>
        <div className="mt-12 space-y-6">
          {siteConfig.services.map((service) => (
            <Reveal key={service.id}>
              <article className="card grid gap-6 lg:grid-cols-2 lg:gap-12">
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                </div>
                <ul className="space-y-3 rounded-2xl bg-paper p-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3 font-semibold">
                      <span
                        className="gable mt-1.5 h-3 w-3 shrink-0 bg-brand"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="section">
      <div className="container-site">
        <h2 className="section-title">Selected proof and concept work</h2>
        <p className="section-lead">
          What I have done is kept separate from ideas I have designed for
          roofing.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <article className="card">
            <p className="text-sm font-bold text-brand">Meta Ads test</p>
            <h3 className="mt-2 text-2xl font-extrabold">
              25 WhatsApp conversations generated
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              A focused Meta Ads test produced 25 WhatsApp conversations. It was
              not a roofing-client campaign, and it does not predict results for
              your business.
            </p>
          </article>
          <article className="card">
            <p className="text-sm font-bold text-brand">Research experience</p>
            <h3 className="mt-2 text-2xl font-extrabold">
              50 international local businesses reviewed
            </h3>
            <p className="mt-3 leading-relaxed text-ink-muted">
              I researched gaps in their digital presence and lead generation.
              These businesses were research subjects, not clients.
            </p>
          </article>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {concepts.map((concept) => (
            <Reveal key={concept.id}>
              <article className="card h-full">
                <p className="inline-block rounded-full bg-brand-lavender px-4 py-1.5 text-sm font-bold text-brand-deep">
                  Concept campaign
                </p>
                <h3 className="mb-5 mt-4 text-2xl font-extrabold">{concept.title}</h3>
                <ConceptArt
                  id={concept.id}
                  headline={concept.headline}
                  button={concept.button}
                />
                <dl className="mt-6 space-y-4">
                  {concept.details.map(([term, description]) => (
                    <div key={term}>
                      <dt className="font-extrabold">{term}</dt>
                      <dd className="mt-1 leading-relaxed text-ink-muted">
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
    <section id="process" className="section bg-brand-lavender">
      <div className="container-site">
        <h2 className="section-title">My four-step working process</h2>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-card bg-white p-6 shadow-soft">
              <span className="gable flex h-14 w-12 items-center justify-center bg-brand-deep pt-2 text-lg font-extrabold text-white">
                {index + 1}
              </span>
              <h3 className="mt-5 text-xl font-extrabold">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
