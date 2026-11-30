import { asset } from "@/lib/assets";

export type CaseStudy = {
  slug: string;
  navLabel: string;
  title: string;
  intro: string;
  meta: { client: string; industry: string; services: string };
  impact: {
    title: string;
    subtitle: string;
    metrics: { value: string; label: string }[];
  };
  about: { title: string; paragraphs: string[] };
  challenges: {
    title: string;
    subtitle: string;
    items: { number: string; title: string; body: string }[];
  };
  shift: {
    title: string;
    subtitle: string;
    before: { icon: string; title: string; body: string }[];
    after: { icon: string; title: string; body: string }[];
  };
  approach: {
    title: string;
    subtitle: string;
    steps: { number: string; title: string; body: string }[];
  };
  outcomes: {
    title: string;
    subtitle: string;
    metrics: { value: string; label: string }[];
  };
  cta: { title: string; body: string };
};

const metaIcons = {
  client: asset.handshake,
  industry: asset.laptopMinimal,
  services: asset.location01,
} as const;

export { metaIcons };

export const caseStudiesContent: CaseStudy[] = [
  {
    slug: "mother-terasa-groups",
    navLabel: "Mother Terasa Groups",
    title: "A New Digital Experience for Education",
    intro:
      "A thoughtful redesign that brings academic excellence to life through engaging visuals, simplified navigation, and student-focused digital experiences.",
    meta: {
      client: "Mother Terasa Group of Institutions",
      industry: "Education",
      services: "Website Design, SEO, Digital Marketing",
    },
    impact: {
      title: "Measurable Impact with Better Experience",
      subtitle:
        "A few numbers that reflect the work, partnerships, and impact we've built together.",
      metrics: [
        { value: "80%", label: "User Engagement" },
        { value: "5m 4s", label: "Avg Session Duration" },
        { value: "1.8s", label: "Page Speed" },
        { value: "95%", label: "Mobile Experience" },
      ],
    },
    about: {
      title: "About Mother Terasa Group of Institutions",
      paragraphs: [
        "Mother Teresa Educational and Charitable Trust was established in 1999 by Thiru R. Chinnathambi, Chairman of Annavasal union in 1986, renowned philanthropist and humanitarian, with the noble mission to promote quality education in this rural area.",
        "This trust, named after the great humanitarian Mother Teresa, stands for upholding her values. Quality education was a dream for the students in the vicinity. The trust promotes quality education and technical education to the poor students in this district.",
      ],
    },
    challenges: {
      title: "Challenges Faced by The Institution",
      subtitle: "The issues we set out to solve, from usability to engagement.",
      items: [
        {
          number: "01",
          title: "Outdated Website Design",
          body: "The existing visual experience may not have reflected the institution’s academic reputation and modern educational environment.",
        },
        {
          number: "02",
          title: "Complex Navigation",
          body: "Students and parents may have struggled to find course details, admission procedures, faculty information, and important details.",
        },
        {
          number: "03",
          title: "Inconsistent Mobile Experience",
          body: "The website may not have provided an equally intuitive browsing experience across smartphones, tablets, and desktops.",
        },
        {
          number: "04",
          title: "Limited User Engagement",
          body: "A lack of engaging content presentation or clear calls to action may have reduced interaction with key academic information.",
        },
        {
          number: "05",
          title: "Website Performance & Accessibility",
          body: "Slow page loading, readability issues, or accessibility barriers could make essential information harder to access.",
        },
      ],
    },
    shift: {
      title: "From Friction to Flow",
      subtitle:
        "Our user-centered approach transformed key usability issues into design opportunities, creating a clearer, more accessible, and engaging digital experience for the college community.",
      before: [
        {
          icon: asset.shuffle,
          title: "Fragmented Experience",
          body: "Inconsistent layouts and content make the experience feel disconnected.",
        },
        {
          icon: asset.smartphone,
          title: "Inconsistent Usability",
          body: "Inconsistent layouts and content make the experience feel disconnected.",
        },
        {
          icon: asset.userWarning01,
          title: "Unclear User Journeys",
          body: "Users struggle to identify the right information and next steps.",
        },
        {
          icon: asset.cursor01,
          title: "High Interaction Effort",
          body: "Users need extra steps to find information or complete key tasks.",
        },
      ],
      after: [
        {
          icon: asset.blockchain04,
          title: "Connected Experiences",
          body: "Consistent design patterns create a more cohesive digital experience.",
        },
        {
          icon: asset.computerPhoneSync,
          title: "Consistent Cross-Device Experience",
          body: "Responsive layouts support across desktop, tablet, and mobile.",
        },
        {
          icon: asset.workflow,
          title: "Seamless User Journeys",
          body: "Clear pathways guide users toward the information and actions they need.",
        },
        {
          icon: asset.checkList,
          title: "Effortless Interactions",
          body: "Simplified flows help users complete important tasks with less friction.",
        },
      ],
    },
    approach: {
      title: "How we Approached the Challenges and Problems",
      subtitle:
        "Our user-centered approach transformed key usability issues into design opportunities, creating a clearer, more accessible, and engaging digital experience for the college community.",
      steps: [
        {
          number: "1",
          title: "UX Research & User Discovery",
          body: "Identified the needs, expectations, and pain points of students, parents, faculty, and prospective applicants through user research, stakeholder interviews, and feedback analysis.",
        },
        {
          number: "2",
          title: "Information Architecture & Navigation",
          body: "Reorganized website content, simplified menu structures, and created clearer user journeys to make academic and admission information easier to find.",
        },
        {
          number: "3",
          title: "Visual Identity & UI Revamp",
          body: "Refreshed the website’s visual style with consistent typography, colors, imagery, and layouts to establish a modern, professional academic identity.",
        },
        {
          number: "4",
          title: "Responsive & Accessible Design",
          body: "Designed adaptable layouts and improved readability, touch interactions, and content accessibility across mobile, tablet, and desktop devices.",
        },
        {
          number: "5",
          title: "Content Strategy & Engagement",
          body: "Prioritized important information, strengthened visual hierarchy, and clarified calls to action to help visitors explore courses, admissions, and campus resources.",
        },
        {
          number: "6",
          title: "Usability Testing & Performance Optimization",
          body: "Evaluated navigation and key user flows, refined interface elements based on findings, and prioritized optimized assets and efficient page structures.",
        },
      ],
    },
    outcomes: {
      title: "Key Performance Highlights",
      subtitle:
        "A look at the real numbers behind a smarter, more user-friendly experience, and the impact it made on users and the business.",
      metrics: [
        { value: "80%", label: "Conversion Rate" },
        { value: "-30%", label: "Bounce Rate" },
        { value: "2x", label: "User Engagement" },
        { value: "4.5", label: "User Satisfaction" },
      ],
    },
    cta: {
      title: "Your Next Digital Move Starts Here.",
      body: "We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth.",
    },
  },

  {
    slug: "mukkani",
    navLabel: "Mukkani",
    title: "Turning Healthy Breakfasts into a Growing Local Brand",
    intro:
      "Content and performance marketing that grew brand visibility, subscriptions and daily deliveries for Mukkani.",
    meta: {
      client: "Mukkani",
      industry: "Food & Breakfast Subscriptions",
      services: "Digital Marketing & Performance Marketing",
    },
    impact: {
      title: "Delivering Measurable Business Growth",
      subtitle:
        "Real results that reflect our content strategy, campaign performance and business impact.",
      metrics: [
        { value: "65.2%", label: "Instagram Follower Growth" },
        { value: "9L+", label: "Content Views (90 Days)" },
        { value: "70", label: "Boxes Delivered Daily" },
        { value: "~30", label: "Paid Subscriptions from Ads" },
      ],
    },
    about: {
      title: "About Mukkani",
      paragraphs: [
        "Mukkani is a morning breakfast subscription service in Tiruchirappalli, delivering fresh-cut fruits and vegetarian salads to customers' doorsteps. Daily menus typically include two fruit varieties and one salad.",
        "The brand partnered with Cipher MuteX to grow brand visibility, attract new subscribers and increase daily deliveries through content and performance marketing on Instagram and Meta Ads.",
      ],
    },
    challenges: {
      title: "Challenges Faced by the Client",
      subtitle:
        "The growth goals we set out to achieve, from new subscribers to daily deliveries.",
      items: [
        {
          number: "01",
          title: "Customer Acquisition",
          body: "Attracting new subscribers for the morning breakfast service.",
        },
        {
          number: "02",
          title: "Low Social Media Engagement",
          body: "Growing engagement and followers on Instagram.",
        },
        {
          number: "03",
          title: "Brand Visibility in Trichy",
          body: "Building awareness across Trichy and surrounding areas.",
        },
        {
          number: "04",
          title: "Increasing Daily Deliveries",
          body: "Moving daily deliveries beyond the 40–45 box baseline.",
        },
        {
          number: "05",
          title: "Subscription Enquiries",
          body: "Answering common questions on duration, carry-forward days, customisation and delivery availability.",
        },
      ],
    },
    shift: {
      title: "From Challenges to Growth",
      subtitle:
        "Every business challenge was matched with a focused marketing solution that drove real growth.",
      before: [
        {
          icon: asset.userAdd2,
          title: "Customer Acquisition",
          body: "Few new subscribers were joining the breakfast service.",
        },
        {
          icon: asset.thumbsDown1,
          title: "Low Social Media Engagement",
          body: "Limited followers and interaction on Instagram.",
        },
        {
          icon: asset.location3,
          title: "Brand Visibility in Trichy",
          body: "Low awareness of the brand across the city.",
        },
        {
          icon: asset.deliveryTruck2,
          title: "Increasing Daily Deliveries",
          body: "Deliveries were stuck at 40–45 boxes a day.",
        },
      ],
      after: [
        {
          icon: asset.megaphone01,
          title: "Meta Lead Generation Campaigns",
          body: "Requirement-based campaigns that bring in new subscription leads.",
        },
        {
          icon: asset.video01,
          title: "Reels, Recipes & Morning Routine Content",
          body: "Relatable video content that builds engagement and followers.",
        },
        {
          icon: asset.locationUser01,
          title: "Location-Based Targeting",
          body: "Ads focused on customers across Trichy and nearby areas.",
        },
        {
          icon: asset.chartIncrease,
          title: "Performance Marketing & Seasonal Campaigns",
          body: "Puratasi and Sasti campaigns that lifted orders at key moments.",
        },
      ],
    },
    approach: {
      title: "How We Approached the Challenges",
      subtitle:
        "A content-led, data-driven marketing process built around Mukkani's business goals.",
      steps: [
        {
          number: "1",
          title: "Marketing Planning",
          body: "Strategy and content planning based on business needs.",
        },
        {
          number: "2",
          title: "Content Production",
          body: "Scripting, shooting and editing 10–12 videos every month.",
        },
        {
          number: "3",
          title: "Social Media",
          body: "Morning routines, recipes and team interaction videos.",
        },
        {
          number: "4",
          title: "Performance Marketing",
          body: "Requirement-based Meta lead generation campaigns.",
        },
        {
          number: "5",
          title: "Seasonal Awareness",
          body: "Puratasi and Sasti campaigns to reach festive audiences.",
        },
        {
          number: "6",
          title: "Location Targeting",
          body: "Reaching customers across Trichy and surrounding areas through WhatsApp enquiries.",
        },
      ],
    },
    outcomes: {
      title: "Performance KPIs",
      subtitle:
        "Our approach focused on measurable reach, advertising efficiency and subscriber growth.",
      metrics: [
        { value: "3.96L", label: "Ad Reach" },
        { value: "₹8.19", label: "Cost per Messaging Conversation" },
        { value: "₹180.79", label: "Est. Media Cost per Subscriber" },
        { value: "98%", label: "Customer Retention" },
      ],
    },
    cta: {
      title: "Grow Your Business with Cipher MuteX.",
      body: "We create result-driven marketing strategies that connect brands with the right customers and turn opportunities into measurable business growth.",
    },
  },

  {
    slug: "inilaxa",
    navLabel: "Inilaxa",
    title: "Bringing Timeless Antique Jewellery to the Digital World",
    intro:
      "A responsive e-commerce experience and a smart admin dashboard designed to showcase heritage jewellery, simplify online buying and streamline daily operations for Inilaxa.",
    meta: {
      client: "Inilaxa",
      industry: "Antique Jewellery & Retail",
      services: "UI/UX Design – E-commerce Website & Admin Dashboard",
    },
    impact: {
      title: "Designed for Growth, Built for Scale",
      subtitle:
        "A complete digital ecosystem that brings Inilaxa's collection online and keeps every order, product and customer in one place.",
      metrics: [
        { value: "60+", label: "Screens Designed" },
        { value: "2", label: "Platforms Delivered" },
        { value: "6", label: "Dashboard Modules" },
        { value: "100%", label: "Responsive Design" },
      ],
    },
    about: {
      title: "About Inilaxa",
      paragraphs: [
        "Inilaxa is an antique jewellery brand known for heritage-inspired, handcrafted designs. To reach customers beyond its store, the brand partnered with Cipher MuteX to design a responsive e-commerce website for selling antique jewellery online, along with an admin dashboard to manage orders, inventory, deliveries, customers and monthly revenue across product categories.",
      ],
    },
    challenges: {
      title: "Challenges Faced by the Client",
      subtitle:
        "The gaps we set out to close, from online shopping to everyday operations.",
      items: [
        {
          number: "01",
          title: "Showcasing Heritage Online",
          body: "Intricate antique designs needed to look as detailed and premium online as they do in store.",
        },
        {
          number: "02",
          title: "Building Buyer Trust",
          body: "High-value jewellery purchases required clear product details, pricing and policies to win customer confidence.",
        },
        {
          number: "03",
          title: "Smooth Mobile Shopping",
          body: "Most customers browse on phones, so discovery and checkout had to be effortless on small screens.",
        },
        {
          number: "04",
          title: "Manual Order & Inventory Handling",
          body: "Orders, stock and deliveries were tracked separately, making daily operations slow and error-prone.",
        },
        {
          number: "05",
          title: "Limited Business Visibility",
          body: "The team lacked a clear view of monthly revenue by category, customer activity and delivery status.",
        },
      ],
    },
    shift: {
      title: "From Challenges to Solutions",
      subtitle:
        "Every business challenge was matched with a focused design solution for buyers and the Inilaxa team.",
      before: [
        {
          icon: asset.shuffle,
          title: "Products Lacked Detail",
          body: "Small images and limited information made jewellery hard to evaluate.",
        },
        {
          icon: asset.userWarning01,
          title: "Low Buyer Confidence",
          body: "Customers hesitated to buy high-value pieces online.",
        },
        {
          icon: asset.cursor01,
          title: "Lengthy Checkout",
          body: "Too many steps caused shoppers to drop off before paying.",
        },
        {
          icon: asset.smartphone,
          title: "Scattered Operations",
          body: "Orders, stock and deliveries were managed in separate places.",
        },
      ],
      after: [
        {
          icon: asset.blockchain04,
          title: "Rich Product Showcases",
          body: "Large galleries, zoom views and detailed specs highlight every craft detail.",
        },
        {
          icon: asset.checkList,
          title: "Trust-Focused Design",
          body: "Clear pricing, certifications, reviews and policies build confidence to buy.",
        },
        {
          icon: asset.workflow,
          title: "Simplified Checkout",
          body: "A streamlined 3-step checkout makes buying quick and easy on any device.",
        },
        {
          icon: asset.computerPhoneSync,
          title: "Unified Admin Dashboard",
          body: "One dashboard to manage orders, inventory, deliveries, customers and revenue.",
        },
      ],
    },
    approach: {
      title: "How We Approached the Challenges",
      subtitle:
        "A user-centered process that turned Inilaxa's vision into a seamless shopping experience and a powerful admin tool.",
      steps: [
        {
          number: "1",
          title: "Discovery & User Research",
          body: "Understanding the brand, its customers and how jewellery buyers browse, compare and decide.",
        },
        {
          number: "2",
          title: "Information Architecture",
          body: "Organising collections, categories and filters so customers find the right piece quickly.",
        },
        {
          number: "3",
          title: "Wireframing & User Flows",
          body: "Mapping key journeys, from discovery to checkout and order management in the dashboard.",
        },
        {
          number: "4",
          title: "Visual Design & Branding",
          body: "Crafting an elegant, heritage-inspired interface that reflects the beauty of antique jewellery.",
        },
        {
          number: "5",
          title: "Dashboard Design",
          body: "Designing modules for orders, inventory, deliveries, customer reports and category-wise revenue.",
        },
        {
          number: "6",
          title: "Prototyping & Usability Testing",
          body: "Testing clickable prototypes and refining flows for a smooth, responsive experience on every device.",
        },
      ],
    },
    outcomes: {
      title: "What the Design Delivers",
      subtitle:
        "Key outcomes built into the new shopping experience and admin dashboard to help Inilaxa sell and manage with ease.",
      metrics: [
        { value: "3", label: "Steps to Checkout" },
        { value: "1", label: "Unified Admin Dashboard" },
        { value: "100%", label: "Mobile-Friendly Shopping" },
        { value: "24/7", label: "Online Store Access" },
      ],
    },
    cta: {
      title: "Your Next Digital Experience Starts Here.",
      body: "We design intuitive websites and dashboards that showcase your products, simplify operations and help your business grow online.",
    },
  },

  {
    slug: "v-study",
    navLabel: "V Study",
    title: "Building a Trusted Brand Identity for Vyess FMS",
    intro:
      "A modern logo and complete visual identity that reflects reliability, professionalism and care in facility management.",
    meta: {
      client: "Vyess FMS",
      industry: "Facility Management",
      services: "Branding – Logo, Colour Palette, Typography & Brand Guidelines",
    },
    impact: {
      title: "From Concept to Brand in One Week",
      subtitle:
        "A focused branding process that delivered a complete identity quickly, without compromising on quality.",
      metrics: [
        { value: "3", label: "Logo Concepts Presented" },
        { value: "4", label: "Revision Rounds" },
        { value: "1 Week", label: "Project Duration" },
        { value: "4", label: "Brand Assets Delivered" },
      ],
    },
    about: {
      title: "About Vyess FMS",
      paragraphs: [
        "Vyess FMS is a facility management company that helps businesses keep their workplaces clean, safe and running smoothly. As the company grew, it needed a professional identity that could build trust with clients and present a consistent image across every touchpoint.",
        "The brand partnered with Cipher MuteX to create a new logo, colour palette, typography system and brand guidelines.",
      ],
    },
    challenges: {
      title: "Challenges Faced by the Client",
      subtitle:
        "The branding gaps we set out to close, from first impressions to long-term consistency.",
      items: [
        {
          number: "01",
          title: "No Distinct Brand Identity",
          body: "The business lacked a logo and visual identity that clearly represented who they are.",
        },
        {
          number: "02",
          title: "Building Trust in a Service Industry",
          body: "Facility management clients look for reliability, so the brand needed to look professional and dependable.",
        },
        {
          number: "03",
          title: "Standing Out from Competitors",
          body: "Many facility management brands look alike, making it hard to be noticed and remembered.",
        },
        {
          number: "04",
          title: "Inconsistent Visual Communication",
          body: "Without defined colours and fonts, materials looked different across documents, uniforms and digital channels.",
        },
        {
          number: "05",
          title: "Tight One-Week Timeline",
          body: "The complete identity had to be researched, designed, refined and delivered within a single week.",
        },
      ],
    },
    shift: {
      title: "From Challenges to Solutions",
      subtitle:
        "Every branding challenge was matched with a focused design solution for a stronger, more consistent identity.",
      before: [
        {
          icon: asset.copy01,
          title: "Generic Appearance",
          body: "The business looked similar to other facility management providers.",
        },
        {
          icon: asset.viewOff,
          title: "Low Brand Recall",
          body: "Clients found it hard to remember and recognise the brand.",
        },
        {
          icon: asset.colors,
          title: "Inconsistent Visuals",
          body: "Colours and fonts changed from one material to another.",
        },
        {
          icon: asset.fileUnknown,
          title: "No Usage Rules",
          body: "There was no reference for using the brand correctly.",
        },
      ],
      after: [
        {
          icon: asset.penTool02,
          title: "Distinctive Logo Mark",
          body: "A unique, modern logo that sets Vyess FMS apart at first glance.",
        },
        {
          icon: asset.star,
          title: "Memorable Visual Identity",
          body: "A clean, recognisable identity that stays with clients after every interaction.",
        },
        {
          icon: asset.textFont,
          title: "Defined Colour & Typography",
          body: "A set colour palette and type system for a consistent look everywhere.",
        },
        {
          icon: asset.bookOpen01,
          title: "Complete Brand Guidelines",
          body: "Clear guidelines that keep the brand consistent across print and digital.",
        },
      ],
    },
    approach: {
      title: "How We Approached the Challenges",
      subtitle:
        "A focused, collaborative process that took Vyess FMS from first idea to a complete brand identity in one week.",
      steps: [
        {
          number: "1",
          title: "Brand Discovery",
          body: "Understanding the business, its services, target clients and brand personality.",
        },
        {
          number: "2",
          title: "Industry & Competitor Research",
          body: "Studying the facility management market to find ways for the brand to stand out.",
        },
        {
          number: "3",
          title: "Logo Concept Development",
          body: "Designing and presenting 3 unique logo concepts, each with a distinct creative direction.",
        },
        {
          number: "4",
          title: "Refinement & Revisions",
          body: "Refining the chosen concept through 4 revision rounds based on client feedback.",
        },
        {
          number: "5",
          title: "Colour Palette & Typography",
          body: "Defining brand colours and fonts that communicate trust, clarity and professionalism.",
        },
        {
          number: "6",
          title: "Brand Guidelines & Handover",
          body: "Delivering final logo files and brand guidelines for consistent use across all platforms.",
        },
      ],
    },
    outcomes: {
      title: "What the Brand Delivers",
      subtitle:
        "A complete, ready-to-use identity that helps Vyess FMS look professional and consistent wherever clients see it.",
      metrics: [
        { value: "100%", label: "Scalable Vector Logo" },
        { value: "1", label: "Complete Brand Guide" },
        { value: "100%", label: "Print & Digital Ready" },
        { value: "1", label: "Consistent Brand Identity" },
      ],
    },
    cta: {
      title: "Ready to Build a Brand People Remember?",
      body: "Let's create a bold, consistent brand identity that sets you apart and connects with your audience.",
    },
  },

  {
    slug: "ak-mens-wear",
    navLabel: "Ak Mens Wear",
    title: "Turning Customer Conversations into Business Growth",
    intro:
      "Driving customer enquiries, expanding brand visibility and supporting revenue growth through targeted performance marketing for AK57 Men's World.",
    meta: {
      client: "AK57 Men's World",
      industry: "Fashion & Apparel",
      services: "Digital Marketing – Facebook & Instagram Ads",
    },
    impact: {
      title: "Delivering Measurable Business Growth",
      subtitle:
        "Real results that reflect our advertising strategy, campaign performance and business impact.",
      metrics: [
        { value: "50%+", label: "Monthly Revenue Growth" },
        { value: "5,400+", label: "Messaging Conversations" },
        { value: "23.97L", label: "Accounts Reached in July" },
        { value: "₹4.5L+", label: "Monthly Revenue Achieved" },
      ],
    },
    about: {
      title: "About AK57 Men's World",
      paragraphs: [
        "AK57 Men's World is a men's apparel brand from Dindigul, Tamil Nadu, focused on group shirt orders and retail fashion. With WhatsApp as its primary channel for customer enquiries and orders, the brand partnered with Cipher MuteX to expand its market presence, generate more customer enquiries and increase monthly sales revenue.",
        "Since February 2026, we have been running performance marketing campaigns for AK57 across Facebook and Instagram.",
      ],
    },
    challenges: {
      title: "Challenges Faced by the Client",
      subtitle:
        "The growth goals we set out to achieve, from more enquiries to measurable sales.",
      items: [
        {
          number: "01",
          title: "Increasing Group Shirt Orders",
          body: "The brand wanted to generate more enquiries and sales for bulk shirt orders.",
        },
        {
          number: "02",
          title: "WhatsApp-Based Sales",
          body: "Advertising needed to align with the brand's existing WhatsApp ordering process.",
        },
        {
          number: "03",
          title: "Expanding Customer Reach",
          body: "The brand needed to reach potential customers across Dindigul and Tamil Nadu.",
        },
        {
          number: "04",
          title: "Increasing Brand Visibility",
          body: "The brand needed greater awareness among relevant customer segments.",
        },
        {
          number: "05",
          title: "Sales Attribution",
          body: "Advertising enquiries needed to be connected with confirmed orders and revenue.",
        },
      ],
    },
    shift: {
      title: "From Challenges to Growth",
      subtitle:
        "Every business challenge was matched with a focused performance marketing solution.",
      before: [
        {
          icon: asset.shuffle,
          title: "Group Shirt Enquiries",
          body: "Bulk shirt orders needed a steady flow of new enquiries.",
        },
        {
          icon: asset.smartphone,
          title: "WhatsApp-Based Ordering",
          body: "Customers enquire and order through WhatsApp, so ads had to lead there.",
        },
        {
          icon: asset.userWarning01,
          title: "Expanding Market Reach",
          body: "The brand needed to reach new customers beyond its existing audience.",
        },
        {
          icon: asset.cursor01,
          title: "Brand Visibility",
          body: "Awareness was limited among relevant customer segments.",
        },
      ],
      after: [
        {
          icon: asset.blockchain04,
          title: "Targeted Lead Generation",
          body: "Lead-focused campaigns brought in a consistent stream of group order enquiries.",
        },
        {
          icon: asset.computerPhoneSync,
          title: "Direct Messaging Campaigns",
          body: "Ads opened WhatsApp conversations directly, matching how customers buy.",
        },
        {
          icon: asset.workflow,
          title: "Geographic Audience Targeting",
          body: "Location-based targeting reached the right people across Dindigul and Tamil Nadu.",
        },
        {
          icon: asset.checkList,
          title: "Awareness & Traffic Campaigns",
          body: "Awareness and traffic campaigns built recognition and kept the brand top of mind.",
        },
      ],
    },
    approach: {
      title: "How We Approached the Challenges",
      subtitle:
        "A focused, data-driven process that turned customer conversations into consistent sales.",
      steps: [
        {
          number: "1",
          title: "Business & Audience Research",
          body: "Understanding the business objectives, product categories and target customers.",
        },
        {
          number: "2",
          title: "Campaign Strategy",
          body: "Selecting lead generation as the primary objective, supported by awareness and traffic campaigns.",
        },
        {
          number: "3",
          title: "Creative & Content Planning",
          body: "Using client-provided product videos to create targeted, scroll-stopping advertisements.",
        },
        {
          number: "4",
          title: "Campaign Execution",
          body: "Launching Facebook and Instagram advertisements across selected locations.",
        },
        {
          number: "5",
          title: "Performance Monitoring",
          body: "Tracking campaign spend, messaging conversations, reach and advertising efficiency.",
        },
        {
          number: "6",
          title: "Campaign Expansion",
          body: "Expanding into product-specific, store visit and seasonal campaigns.",
        },
      ],
    },
    outcomes: {
      title: "Performance KPIs",
      subtitle:
        "From ₹3 Lakh to ₹4.5 Lakh+ in monthly revenue, driven by measurable customer acquisition and advertising efficiency.",
      metrics: [
        { value: "₹1.84L", label: "Managed Ad Spend" },
        { value: "₹1.5L+", label: "Additional Monthly Revenue" },
        { value: "42.03L", label: "July Ad Impressions" },
        { value: "₹2.21", label: "Cost per Conversation" },
      ],
    },
    cta: {
      title: "Your Next Growth Story Starts Here.",
      body: "We create result-driven marketing strategies that connect brands with the right customers and turn opportunities into measurable business growth.",
    },
  },
];

export function caseStudyBySlug(slug: string) {
  return caseStudiesContent.find((study) => study.slug === slug);
}
