/**
 * Site-wide content taken from the CX Figma file (header tab, footer,
 * services stack). Kept in one place so every page stays in sync.
 */

export const site = {
  name: "CipherMuteX",
  tagline: "Your Gateway to Digital Realm",
  email: "ciphermutex@Outlook.com",
  phone: "+91 95001 28989",
  announcement: {
    lead: "“New ideas. New possibilities. ",
    link: "Let’s build what’s next →”",
    href: "/contact",
  },
  blurb:
    "We combine creativity, technology, and strategy to build digital solutions that move businesses forward.",
  footerStatement:
    "Ideas become useful when strategy, design, and technology move together.",
  copyright: "© 2026 CipherMuteX. All Rights Reserved",
} as const;

export type ServiceSlug =
  | "ui-ux-and-product-design"
  | "custom-software-solutions"
  | "seo-and-sem"
  | "branding-and-creative-design"
  | "web-and-app-development"
  | "digital-marketing";

export const services: {
  slug: ServiceSlug;
  title: string;
  description: string;
}[] = [
  {
    slug: "ui-ux-and-product-design",
    title: "UI/UX and Product Design",
    description:
      "We combine research, creativity, and usability principles to design interfaces that enhance customer satisfaction and improve interaction.",
  },
  {
    slug: "custom-software-solutions",
    title: "Custom Software Solutions",
    description:
      "Custom software solutions designed to improve productivity, automate workflows, and support business growth.",
  },
  {
    slug: "seo-and-sem",
    title: "SEO & SEM",
    description:
      "Search optimization and marketing strategies designed to increase rankings, traffic, and conversions.",
  },
  {
    slug: "branding-and-creative-design",
    title: "Branding and Creative Design",
    description:
      "Data-driven digital marketing solutions designed to increase visibility, engagement, and business growth.",
  },
  {
    slug: "web-and-app-development",
    title: "Web and App Development",
    description:
      "Data-driven digital marketing solutions designed to increase visibility, engagement, and business growth.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Data-driven digital marketing solutions designed to increase visibility, engagement, and business growth.",
  },
];

export const caseStudies = [
  { slug: "mukkani", title: "Mukkani" },
  { slug: "inilaxa", title: "Inilaxa" },
  { slug: "mother-terasa-groups", title: "Mother Terasa Groups" },
  { slug: "v-study", title: "V Study" },
  { slug: "ak-mens-wear", title: "Ak Mens Wear" },
];

export const primaryNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Services",
    href: "/services",
    children: services.map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
    })),
  },
  { label: "Our Work Flow", href: "/work-flow" },
  {
    label: "Case Studies",
    href: "/case-studies",
    children: caseStudies.map((c) => ({
      label: c.title,
      href: `/case-studies/${c.slug}`,
    })),
  },
] as const;

export const footerNav = {
  company: [
    { label: "About Cx", href: "/about" },
    { label: "Careers", href: "/careers", badge: "Hiring" },
    { label: "Our Work Flow", href: "/work-flow" },
    { label: "Contact Us", href: "/contact" },
  ],
  caseStudies: caseStudies.map((c) => ({
    label: c.title,
    href: `/case-studies/${c.slug}`,
  })),
  services: [
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    {
      label: "Web and App Development",
      href: "/services/web-and-app-development",
    },
    { label: "SEO & SEM", href: "/services/seo-and-sem" },
    {
      label: "Custom Software Solutions",
      href: "/services/custom-software-solutions",
    },
    {
      label: "UI/UX and Product Design",
      href: "/services/ui-ux-and-product-design",
    },
    {
      label: "Branding and Creative Design",
      href: "/services/branding-and-creative-design",
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
    { label: "Cookie Policy", href: "/cookie-policy" },
  ],
} as const;

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com", icon: "facebook" },
] as const;
