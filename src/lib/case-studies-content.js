import { asset } from "@/lib/assets";

const metaIcons = {
  client: asset.handshake,
  industry: asset.laptopMinimal,
  services: asset.location01,
} ;

export { metaIcons };

export const caseStudiesContent = [
  {
    slug: "mother-terasa-groups",
    navLabel: "Mother Terasa Groups",
    title: "A clearer way to find courses and admissions information",
    intro:
      "We redesigned the website experience for Mother Terasa Group of Institutions so prospective students and families could explore programmes, admissions and campus information in a clearer order.",
    meta: {
      client: "Mother Terasa Group of Institutions",
      industry: "Education",
      services: "Website design and search planning",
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
        "Prospective students and parents arrive with practical questions. They need to know what they can study, how to apply and where to find campus information. The redesign needed to bring those answers forward and make the same journeys easier to follow on a phone.",
      steps: [
        {
          number: "1",
          title: "Navigation",
          body: "Grouped priority content around programmes, admissions and campus information.",
        },
        {
          number: "2",
          title: "Page design",
          body: "Established consistent patterns for headings, page sections and key actions.",
        },
        {
          number: "3",
          title: "Mobile experience",
          body: "Designed responsive layouts and gave important links and actions space on smaller screens.",
        },
        {
          number: "4",
          title: "Content structure",
          body: "Put essential information first and used clearer labels for next steps.",
        },
        {
          number: "5",
          title: "Our approach",
          body: "Review student and parent needs, map priority journeys, reorganise the content, refresh the visual design, prototype responsive pages, and refine the main flows during review.",
        },
        {
          number: "6",
          title: "What the design delivers",
          body: "A consistent experience across devices, clearer routes into programme and admissions pages, and page layouts that make important information easier to scan.",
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
      title: "Make your institution’s website easier to explore",
      body: "We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth.",
      action: "Discuss your website project",
    },
  },

  {
    slug: "mukkani",
    navLabel: "Mukkani",
    title: "Helping local customers discover a breakfast subscription",
    intro:
      "Mukkani delivers subscription breakfasts in Tiruchirappalli. We planned local content and Meta campaigns to explain the service and make it easier for interested customers to ask about plans and delivery.",
    meta: {
      client: "Mukkani",
      industry: "Local food and breakfast subscriptions",
      services: "Digital marketing and paid social",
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
        "The campaign needed to reach households in the delivery area and answer the questions that often come before a subscription, including plan duration, menu options and delivery availability.",
      steps: [
        {
          number: "1",
          title: "Local targeting",
          body: "Focused campaigns on Tiruchirappalli and nearby areas served by the business.",
        },
        {
          number: "2",
          title: "Content production",
          body: "Created short videos about breakfast, ingredients and everyday routines to show what customers could expect.",
        },
        {
          number: "3",
          title: "Subscription enquiries",
          body: "Used Meta campaigns to direct interested customers to WhatsApp, where the team could answer questions.",
        },
        {
          number: "4",
          title: "Seasonal content",
          body: "Planned timely concepts around relevant local occasions alongside regular subscription messaging.",
        },
        {
          number: "5",
          title: "Our approach",
          body: "Define the audience and offer, develop content ideas, produce and publish videos, launch lead campaigns, review conversations and refine the next round of creative.",
        },
        {
          number: "6",
          title: "What the campaign put in place",
          body: "A recurring social content plan, location-based campaigns and a clear way for customers to ask about subscriptions.",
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
      title: "Reach more people in your service area",
      body: "We create result-driven marketing strategies that connect brands with the right customers and turn opportunities into measurable business growth.",
      action: "Discuss your marketing goals",
    },
  },

  {
    slug: "inilaxa",
    navLabel: "Inilaxa",
    title: "Designing an online store for antique jewellery",
    intro:
      "We designed a responsive storefront and an admin dashboard for Inilaxa. The storefront helps shoppers explore jewellery in detail. The dashboard brings the information the team needs for daily operations into one place.",
    meta: {
      client: "Inilaxa",
      industry: "Antique jewellery and retail",
      services: "UI/UX design for e-commerce and an admin dashboard",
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
          icon: asset.imageNotFound01,
          title: "Products Lacked Detail",
          body: "Small images and limited information made jewellery hard to evaluate.",
        },
        {
          icon: asset.shieldAlert,
          title: "Low Buyer Confidence",
          body: "Customers hesitated to buy high-value pieces online.",
        },
        {
          icon: asset.shoppingCartRemove01,
          title: "Lengthy Checkout",
          body: "Too many steps caused shoppers to drop off before paying.",
        },
        {
          icon: asset.puzzle,
          title: "Scattered Operations",
          body: "Orders, stock and deliveries were managed in separate places.",
        },
      ],
      after: [
        {
          icon: asset.zoomInArea,
          title: "Rich Product Showcases",
          body: "Large galleries, zoom views and detailed specs highlight every craft detail.",
        },
        {
          icon: asset.checkmarkBadge01,
          title: "Trust-Focused Design",
          body: "Clear pricing, certifications, reviews and policies build confidence to buy.",
        },
        {
          icon: asset.shoppingCartCheck01,
          title: "Simplified Checkout",
          body: "A streamlined 3-step checkout makes buying quick and easy on any device.",
        },
        {
          icon: asset.dashboardSquare01,
          title: "Unified Admin Dashboard",
          body: "One dashboard to manage orders, inventory, deliveries, customers and revenue.",
        },
      ],
    },
    approach: {
      title: "How We Approached the Challenges",
      subtitle:
        "Shoppers needed larger product images, clear details and a straightforward path to checkout. Inilaxa’s team needed a clearer view of orders, inventory, deliveries and customer activity.",
      steps: [
        {
          number: "1",
          title: "Product discovery",
          body: "Collection pages, categories and filters help shoppers narrow their search.",
        },
        {
          number: "2",
          title: "Product pages",
          body: "Larger galleries and space for specifications, pricing and policies help customers evaluate individual pieces.",
        },
        {
          number: "3",
          title: "Mobile checkout",
          body: "A short checkout flow gives shoppers clear steps from cart to confirmation.",
        },
        {
          number: "4",
          title: "Admin dashboard",
          body: "A shared interface brings orders, inventory, delivery status, customer records and revenue views together.",
        },
        {
          number: "5",
          title: "Our approach",
          body: "Study the shopping journey, organise collections and filters, map checkout and order flows, design the storefront, build dashboard layouts and review the clickable prototype.",
        },
        {
          number: "6",
          title: "What the design delivers",
          body: "Two connected design experiences for shoppers and staff, with responsive storefront layouts and a dashboard organised around daily tasks.",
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
      title: "Plan a store customers can shop with confidence",
      body: "We design intuitive websites and dashboards that showcase your products, simplify operations and help your business grow online.",
      action: "Discuss your e-commerce project",
    },
  },

  {
    slug: "samudra-herbs",
    navLabel: "Samudra Herbs",
    title: "Building a Trusted Brand Identity for Samudra Herbs",
    intro:
      "A fresh logo and complete visual identity that reflects purity, heritage and trust in natural herbal wellness.",
    meta: {
      client: "Samudra Herbs",
      industry: "Herbal & Natural Wellness",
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
      title: "About Samudra Herbs",
      paragraphs: [
        "Samudra Herbs is a herbal wellness brand offering natural, plant-based remedies and botanical products crafted for everyday health. As the brand prepared to expand its reach, it needed an authentic identity that could build trust with customers and present a consistent look across packaging and digital touchpoints.",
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
          body: "The business lacked a logo and visual identity that clearly reflected its natural, herbal roots.",
        },
        {
          number: "02",
          title: "Building Trust in Herbal Wellness",
          body: "Health-conscious buyers look for purity and authenticity, so the brand needed to look credible and trustworthy.",
        },
        {
          number: "03",
          title: "Standing Out from Competitors",
          body: "Many herbal and Ayurvedic brands rely on similar visual cues, making it hard to be noticed and remembered.",
        },
        {
          number: "04",
          title: "Inconsistent Visual Communication",
          body: "Without defined colours and fonts, materials looked different across product packaging, labels and digital channels.",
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
          body: "The business looked similar to other herbal and wellness brands.",
        },
        {
          icon: asset.viewOff,
          title: "Low Brand Recall",
          body: "Customers found it hard to remember and recognise the brand.",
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
          body: "A unique, organic logo that sets Samudra Herbs apart at first glance.",
        },
        {
          icon: asset.star,
          title: "Memorable Visual Identity",
          body: "A clean, recognisable identity that stays with customers from shelf to screen.",
        },
        {
          icon: asset.textFont,
          title: "Defined Colour & Typography",
          body: "A set colour palette and type system for a consistent look everywhere.",
        },
        {
          icon: asset.bookOpen01,
          title: "Complete Brand Guidelines",
          body: "Clear guidelines that keep the brand consistent across packaging, print and digital.",
        },
      ],
    },
    approach: {
      title: "How We Approached the Challenges",
      subtitle:
        "A focused, collaborative process that took Samudra Herbs from first idea to a complete brand identity in one week.",
      steps: [
        {
          number: "1",
          title: "Brand Discovery",
          body: "Understanding the business, its herbal product range, target customers and brand personality.",
        },
        {
          number: "2",
          title: "Industry & Competitor Research",
          body: "Studying the herbal and natural wellness market to find ways for the brand to stand out.",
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
          body: "Defining natural brand colours and fonts that communicate purity, warmth and trust.",
        },
        {
          number: "6",
          title: "Brand Guidelines & Handover",
          body: "Delivering final logo files and brand guidelines for consistent use across packaging and all digital platforms.",
        },
      ],
    },
    outcomes: {
      title: "What the Brand Delivers",
      subtitle:
        "A complete, ready-to-use identity that helps Samudra Herbs look authentic and consistent wherever customers see it.",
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
    title: "Bringing bulk shirt enquiries into WhatsApp",
    intro:
      "AK57 Men’s World wanted to reach more people looking for group shirt orders. We planned Facebook and Instagram campaigns that took interested shoppers directly to the brand’s WhatsApp enquiry channel.",
    meta: {
      client: "AK57 Men’s World",
      industry: "Fashion and apparel",
      services: "Paid social on Facebook and Instagram",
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
        "The brand needed to reach customers beyond its existing audience while keeping the ordering process familiar. Campaign reporting also needed to distinguish a new conversation from a confirmed order.",
      steps: [
        {
          number: "1",
          title: "Product-led creative",
          body: "Used the client’s product videos to show the shirts before shoppers sent an enquiry.",
        },
        {
          number: "2",
          title: "Direct messaging",
          body: "Set up ad journeys that opened WhatsApp so shoppers could ask about quantities, styles and pricing.",
        },
        {
          number: "3",
          title: "Regional targeting",
          body: "Focused on relevant audiences in Dindigul and elsewhere in Tamil Nadu.",
        },
        {
          number: "4",
          title: "Campaign monitoring",
          body: "Reviewed reach, messaging conversations and cost per conversation to guide campaign adjustments.",
        },
        {
          number: "5",
          title: "Our approach",
          body: "Agree on the enquiry goal, select products and creative, set up audiences and ads, launch the campaigns, monitor conversation data and refine the next round.",
        },
        {
          number: "6",
          title: "What the campaign put in place",
          body: "A clearer route from an ad to an enquiry, plus campaign reporting the team could use to review interest in group orders.",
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
      title: "Make it easier for shoppers to enquire",
      body: "We create result-driven marketing strategies that connect brands with the right customers and turn opportunities into measurable business growth.",
      action: "Discuss your next campaign",
    },
  },
];

export function caseStudyBySlug(slug) {
  return caseStudiesContent.find((study) => study.slug === slug);
}
