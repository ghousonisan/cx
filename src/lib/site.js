/**
 * Site-wide content taken from the CX Figma file (header tab, footer,
 * services stack). Kept in one place so every page stays in sync.
 */

export const site = {
  name: "CipherMuteX",
  tagline: "Your Gateway to Digital Realm",
  email: "ciphermutex@outlook.com",
  hrEmail: "hr@ciphermutex.com",
  phone: "+91 95001 28989",
  announcement: {
    lead: "“New ideas. New possibilities. ",
    link: "Let’s build what’s next →”",
    href: "/contact",
  },
  blurb:
    "Cipher MuteX designs and builds websites, apps and software, and helps businesses reach customers through search and digital marketing.",
  footerStatement:
    "Ideas become useful when strategy, design, and technology move together.",
  copyright: "© 2026 Cipher MuteX. All rights reserved.",
} ;

export const services = [
  {
    slug: "custom-software-solutions",
    title: "Custom Software Solutions",
    description:
      "Build internal tools, integrations and automation around the way your team works.",
  },
  {
    slug: "web-and-app-development",
    title: "Web and App Development",
    description:
      "Build a responsive business website, an online store, a web application or a mobile app.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Plan, run and measure campaigns across the channels your audience uses.",
  },
  {
    slug: "seo-and-sem",
    title: "SEO & SEM",
    description:
      "Improve how people find you in search and reach relevant customers with paid search ads.",
  },
  {
    slug: "ui-ux-and-product-design",
    title: "UI/UX and Product Design",
    description:
      "Turn complex tasks into clear screens and journeys for websites, apps and dashboards.",
  },
  {
    slug: "branding-and-creative-design",
    title: "Branding and Creative Design",
    description:
      "Create a recognisable visual identity and apply it across print, digital and social media.",
  },
];

export const caseStudies = [
  { slug: "mukkani", title: "Mukkani" },
  { slug: "inilaxa", title: "Inilaxa" },
  { slug: "mother-terasa-groups", title: "Mother Terasa Groups" },
  { slug: "samudra-herbs", title: "Samudra Herbs" },
  { slug: "ak-mens-wear", title: "Ak Mens Wear" },
];

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
    })),
  },
  { label: "Our Workflow", href: "/work-flow" },
  {
    label: "Case Studies",
    href: "/case-studies",
    children: caseStudies.map((c) => ({
      label: c.title,
      href: `/case-studies/${c.slug}`,
    })),
  },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
] ;

export const footerNav = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Workflow", href: "/work-flow" },
    { label: "Careers", href: "/careers", badge: "Hiring" },
    { label: "Contact Us", href: "/contact" },
  ],
  caseStudies: caseStudies.map((c) => ({
    label: c.title,
    href: `/case-studies/${c.slug}`,
  })),
  services: [
    {
      label: "UI/UX and Product Design",
      href: "/services/ui-ux-and-product-design",
    },
    {
      label: "Web and App Development",
      href: "/services/web-and-app-development",
    },
    {
      label: "Custom Software Solutions",
      href: "/services/custom-software-solutions",
    },
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "SEO & SEM", href: "/services/seo-and-sem" },
    {
      label: "Branding and Creative Design",
      href: "/services/branding-and-creative-design",
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
  ],
} ;

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com", icon: "facebook" },
] ;
