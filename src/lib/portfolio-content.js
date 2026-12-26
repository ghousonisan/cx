/** Content for the home page's portfolio sections. */

/** Path of a portfolio asset in public/figma/portfolio. */
export const art = (file) => `/figma/portfolio/${file}`;

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "software", label: "Software" },
  { id: "e-commerce", label: "E-Commerce" },
  { id: "mobile-apps", label: "Mobile Apps" },
  { id: "websites", label: "Websites" },
  { id: "branding", label: "Branding" },
  { id: "marketing", label: "Marketing" },
];

/** Grouped by the rows they are drawn in on desktop. */
export const CAPABILITIES = [
  [
    { label: "Custom Software Development", icon: "tag-code.svg", to: "/services/custom-software-solutions" },
    { label: "Website Development", icon: "tag-globe.svg", to: "/services/web-and-app-development" },
    // { label: "Landing Page Development", icon: "tag-file-text.svg", to: "/services/web-and-app-development" },
  ],
  [
    { label: "Business Process Automation", icon: "tag-workflow-white.svg", to: "/services/custom-software-solutions" },
    { label: "E-Commerce Development", icon: "tag-shopping-bag.svg", to: "/services/web-and-app-development" },
  ],
  [
    { label: "UI/UX Design", icon: "tag-pen-tool.svg", to: "/services/ui-ux-and-product-design" },
    { label: "Branding", icon: "tag-palette.svg", to: "/services/branding-and-creative-design" },
    { label: "Digital Marketing", icon: "tag-chart-column.svg", to: "/services/digital-marketing" },
  ],
];

export const COLLEGES = [
  { name: "Engineering", image: "engineering", href: "https://www.mtcet.in/" },
  { name: "Polytechnic", image: "polytechnic", href: "https://mtpc.org.in/" },
  { name: "Arts and Science", image: "arts-science", href: "https://mtcas.in/" },
  { name: "Agriculture", image: "agriculture", href: "https://www.motherterasaagricollege.com/" },
  { name: "Education", image: "education", href: "https://motherteresacoedu.org/" },
  { name: "Hotel Management", image: "catering", href: "https://catering.motherterasakalvi.com/" },
  { name: "Physical Education", image: "physical-education", href: "https://physical.motherterasakalvi.com/" },
  { name: "School", image: "school", href: "https://school.motherterasakalvi.com/" },
  { name: "Allied Health", image: "allied-health", href: "https://allied.motherterasakalvi.com/" },
  { name: "Law", image: "law", href: "https://law.motherterasakalvi.com/" },
  { name: "Yoga and Naturopathy", short: "Yoga", image: "yoga", href: "https://yoga.motherterasakalvi.com/" },
  { name: "Physiotherapy", image: "physiotherapy", href: "https://physiotherapy.motherterasakalvi.com/" },
  { name: "Paramedical", image: "paramedical", href: "https://paramedical.motherterasakalvi.com/" },
  { name: "Pharmacy", image: "pharmacy", href: "https://pharmacy.motherterasakalvi.com/" },
  { name: "Nursing", image: "nursing", href: "https://nursing.motherterasakalvi.com/" },
];

/** Website list under The Roy. Each row opens that project's case study. */
export const SITES = [
  {
    name: "ART Gold",
    sector: "Gold Buying and Valuation",
    service: "Website Design and Development",
    status: "Live",
    image: "art-gold-desktop.webp",
    bar: "browser-bar-soft.svg",
    slug: "art-gold",
  },
  {
    name: "Zaikhaa Restaurants",
    sector: "Restaurant and Hospitality",
    service: "Website Design and Development",
    status: "Live",
    image: "zaikhaa-desktop.webp",
    slug: "zaikhaa",
  },
  {
    name: "SK One Way Cabs",
    sector: "Travel and Cab Booking",
    service: "Website and Booking Dashboard",
    status: "Live",
    image: "sk-cabs-desktop.webp",
    bar: "browser-bar-soft.svg",
    slug: "sk-one-way-cabs",
  },
  {
    name: "Mars Force",
    sector: "Oil and Gas Services",
    service: "Website Design and Development",
    status: "Live",
    image: "mars-force-desktop.webp",
    bar: "browser-bar-soft.svg",
    slug: "mars-force",
  },
  {
    name: "Mukkani",
    sector: "Food & Breakfast Subscriptions",
    service: "Website Design and Development",
    status: "Status to confirm",
    image: "mukkani-desktop.webp",
    slug: "mukkani",
    // Exported from Figma as the finished preview, browser bar included.
    complete: true,
  },
];
