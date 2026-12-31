import { Fraunces, Manrope } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  style: ["normal", "italic"],
});

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.seoTitle,
  description: siteConfig.seoDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    images: [{ url: siteConfig.photo, alt: siteConfig.photoAlt }],
  },
  twitter: {
    card: "summary",
    title: siteConfig.seoTitle,
    description: siteConfig.seoDescription,
    images: [{ url: siteConfig.photo, alt: siteConfig.photoAlt }],
  },
};

export const viewport = {
  themeColor: "#07040D",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.title,
  description: siteConfig.positioning,
  url: siteConfig.siteUrl,
  image: `${siteConfig.siteUrl}${siteConfig.photo}`,
  telephone: `+${siteConfig.whatsappNumber}`,
  email: siteConfig.email || undefined,
  address: {
    "@type": "PostalAddress",
    addressCountry: "PK",
  },
  sameAs: [siteConfig.facebookUrl, siteConfig.websiteUrl].filter(Boolean),
  knowsAbout: siteConfig.services.map((service) => service.title),
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    name: siteConfig.certification.name,
    recognizedBy: {
      "@type": "Organization",
      name: siteConfig.certification.issuer,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body>
        <div id="top" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:text-night"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
