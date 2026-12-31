export const siteConfig = {
  siteUrl: "https://faisal-portfolio-brq.pages.dev",

  name: "Faisal Bhatti",
  title: "Digital Marketer | Meta Ads Expert",
  positioning:
    "I help roofing companies turn Facebook and Instagram advertising into enquiries and quote requests.",
  seoTitle: "Faisal Bhatti | Meta Ads & Lead Generation for Roofing Companies",
  seoDescription:
    "Freelance Meta Ads support for roofing companies: Facebook and Instagram campaigns for enquiries and quote requests, with ad creative and follow-up direction.",
  location: "Based in Pakistan, working remotely with international clients",
  workingModel: "Personal freelancer. You work directly with me.",

  photo: "/images/faisal-bhatti.png",
  photoAlt: "Portrait of Faisal Bhatti, Digital Marketer and Meta Ads Expert",

  // Digits only, with country code.
  whatsappNumber: "923011456123",
  whatsappMessage:
    "Hi Faisal, I run a roofing company and I want to discuss Meta Ads and lead generation.",

  // Leave any of these as "" to hide it.
  email: "",
  facebookUrl: "https://www.facebook.com/faisalbhattidigitalmarketer",
  websiteUrl: "https://faisalbhattidigital.blogspot.com/",

  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],

  markets: [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "New Zealand",
    "Germany",
    "Other suitable European markets",
  ],

  services: [
    {
      id: "meta-ads",
      title: "Meta Ads Management for Roofing Companies",
      summary:
        "Facebook and Instagram campaigns planned, launched and managed around the roofing work you want to quote.",
      points: [
        "Campaign structure and audience setup",
        "Testing of ads and messages",
        "Ongoing review and improvement",
      ],
    },
    {
      id: "lead-generation",
      title: "Lead Generation Campaigns for Quote Requests",
      summary:
        "Campaigns built to give homeowners a clear reason and a simple way to ask you for a quote.",
      points: [
        "Offer and service-area focus",
        "Enquiry route through forms or messages",
        "Questions that help you qualify enquiries",
      ],
    },
    {
      id: "creative-follow-up",
      title: "Ad Creative, Offer, and Follow-Up Direction",
      summary:
        "Practical direction for what your ads say, how they look and what happens after someone enquires.",
      points: [
        "Canva-based ad creative",
        "Social media and content direction as support",
        "Follow-up message and timing guidance",
      ],
    },
  ],

  proofPoints: [
    {
      value: "339",
      label: "Messaging conversations in one campaign",
      note: "For an education client, Al Raza Academy. Not a roofing-client result.",
    },
    {
      value: "PKR 3.27",
      label: "Cost per conversation",
      note: "On PKR 1,108.89 of ad spend in that same campaign.",
    },
    {
      value: "Thousands",
      label: "Of leads generated",
      note: "Through paid marketing and organic marketing, managing thousands of rupees in ad spend.",
    },
    {
      value: "Certified",
      label: "Digital Marketer",
      note: "NextGen Digital Skills Academy. Meta Ads freelancing since January 2025.",
    },
  ],

  experience: [
    {
      role: "Meta Ads and Performance Marketing Specialist",
      organisation: "Freelance / independent consultant",
      period: "January 2025 to present",
      description: "",
    },
    {
      role: "Admission Manager",
      organisation: "NDA Digital Skills franchise academy",
      period: "July 2025 to present",
      description:
        "Admissions marketing, student leads and WhatsApp follow-ups. Part of generating thousands of leads through paid and organic marketing, managing thousands of rupees in ad spend.",
    },
    {
      role: "Graphic Designer and Social Media Marketer",
      organisation: "Freelance",
      period: "January 2023 to December 2024",
      description: "",
    },
  ],

  certification: {
    name: "Certified Digital Marketer",
    issuer: "NextGen Digital Skills Academy",
  },
};

export function getWhatsAppUrl(message = siteConfig.whatsappMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
