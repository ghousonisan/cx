import { asset } from "@/lib/assets";

const designTools = [
  { icon: asset.canvaLogomark, label: "Canva" },
  { icon: asset.miroLogomark, label: "Miro" },
  { icon: asset.figmaLogomark, label: "Figma" },
  { icon: asset.illustrator, label: "Illustrator" },
  { icon: asset.photoshop, label: "Photoshop" },
  { icon: asset.sketchLogomark, label: "Sketch" },
  { icon: asset.procreateTool, label: "Procreate" },
  // Exported from Figma as a whole tile (it carries its own shadow).
  { icon: asset.frame2284, label: "InVision", bare: true },
];

const engineeringTools = [
  { icon: asset.group, label: "React" },
  { icon: asset.appsCodingHtml5, label: "HTML5" },
  { icon: asset.appsCodingCss3, label: "CSS3" },
  { icon: asset.appsCodingJs, label: "JavaScript" },
  { icon: asset.logosNextjsOriginal, label: "Next.js" },
  { icon: asset.codePenLogomark, label: "CodePen" },
  { icon: asset.dockerLogomark, label: "Docker" },
  { icon: asset.gitTool, label: "Git" },
];

const marketingTools = [
  { icon: asset.canvaLogomark, label: "Canva" },
  { icon: asset.googleAds, label: "Google Ads" },
  { icon: asset.semrushLogomark, label: "Semrush" },
  { icon: asset.ahref, label: "Ahrefs" },
  { icon: asset.googleAnalyticsLogomark, label: "Google Analytics" },
  { icon: asset.bufferLogomark, label: "Buffer" },
  { icon: asset.mailchimpLogomark, label: "Mailchimp" },
  { icon: asset.metaAds, label: "Meta Ads" },
];

export const serviceContent = {
  "ui-ux-and-product-design": {
    slug: "ui-ux-and-product-design",
    eyebrow: "UI/UX and Product Design",
    headline: "Design that makes your",
    headlineAccent: "product easier to use",
    intro:
      " We design websites, apps and dashboards around the tasks people need to complete, from finding a product to checking out or managing an order.",
    hero: {
      photo: asset.circleFrame,
      copyWidth: 565,
      accent: {
        border: "#ffe7c7",
        text: "linear-gradient(to right, #e97735, #ffbc64)",
      },
      mirror: true,
      quoteTitle: "I Ordered this Product with few clicks",
      quoteBody:
        "“Smooth flow from product page to payment. Loved how fast it was.”",
    },
    impact: {
      title: "Design That Drives Results",
      subtitle:
        "Every design decision we make is measured by how well it works for real users.",
      metrics: [
        { value: "15+", label: "Website and app interfaces" },
        { value: "500+", label: "E-commerce journeys" },
        { value: "10+", label: "Dashboards and internal tools" },
        { value: "100%", label: "Design systems" },
      ],
    },
    workflow: {
      title: "Our UI/UX Work Flow",
      subtitle:
        "A clear, step-by-step process that takes your idea from planning to a fast, secure and scalable product.",
      // Layout details this design draws differently from the others.
      copyWidth: 480,
      background: "linear-gradient(to bottom, #fbfbfb, #ffffff)",
      secondColumnWidth: 339,
      // The design numbers these 01, 03–07; that sequence is kept as drawn.
      steps: [
        {
          number: "01",
          title: "Discover",
          body: "Define the business goal and the users the product needs to serve.",
        },
        {
          number: "02",
          title: "Map journeys",
          body: "Organise content and outline the steps people take to complete key tasks.",
          // Drawn 339px wide in the design (every other card is 332px).
          width: 339,
        },
        {
          number: "03",
          title: "Wireframing",
          body: "Sketch the structure so your team can review the flow early.",
          // This body is set in the medium weight in the design.
          bodyWeight: 500,
        },
        {
          number: "04",
          title: "Design and prototype",
          body: "Create the visual interface and a clickable prototype for review.",
        },
        {
          number: "05",
          title: "Test and refine",
          body: "Use agreed feedback or usability sessions to identify and fix confusing steps.",
        },
        {
          number: "06",
          title: "Hand over",
          body: "Deliver organised Figma files, components and notes for development.",
        },
      ],
    },
    techStack: {
      subtitle:"We use Figma to share layouts, prototypes and reusable components.",
      logos: designTools,
    },
    benefits: {
      title: "Benefits of Our UI/UX Service",
      subtitle: "How thoughtful design turns visitors into happy, loyal customers.",
      items: [
        {
          eyebrow: "Higher Conversions",
          title: "Guide users through key tasks",
          body: "Strategic design decisions help guide users toward important actions such as purchases, inquiries, registrations, or subscriptions.",
        },
        {
          eyebrow: "Smoother Journeys",
          title: "Make navigation easier to understand",
          body: "Clear navigation, intuitive workflows, and thoughtful design reduce confusion and improve overall usability.",
        },
        {
          eyebrow: "Happier Users",
          title: "Keep screens consistent as you add features",
          body: "Well-designed interfaces encourage users to spend more time interacting with your platform and exploring its features.",
        },
        {
          eyebrow: "Wider Adoption",
          title: "Give developers clearer design specifications",
          body: "User-friendly experiences encourage customers and teams to embrace and continue using your digital products.",
        },
      ],
    },
    cta: {
      title: "Make your next product easier to use",
      body: "Show us the journey you want to improve",
      action: "Discuss your design project",
    },
  },

  "web-and-app-development": {
    slug: "web-and-app-development",
    eyebrow: "Web and App Development",
    headline: "Build a website or app people",
    headlineAccent: "can use with confidence",
    headlineBreak: true,
    intro:
      "We build business websites, online stores, web applications and mobile apps for iOS and Android. We plan the features, integrations and handover around how your customers and team will use them.",
    hero: {
      photo: asset.circleFrame2,
      copyWidth: 650,
      accent: {
        border: "#daf6ff",
        text: "linear-gradient(to right, #02a6dc, #1dd399)",
      },
      mirror: true,
      quoteTitle: "Faster Pages and More Enquiries",
      quoteBody: "Our new website and app went live last month.",
    },
    impact: {
      title: "Impact That Drives Results",
      subtitle:
        "Every design decision we make is measured by how well it works for real users.",
      metrics: [
        { value: "20+", label: "Business websites and redesigns" },
        { value: "8+", label: "Online stores and content-managed sites" },
        { value: "<3s", label: "Custom web applications" },
        { value: "24/7", label: "iOS and Android apps" },
      ],
    },
    workflow: {
      title: "Our Web and App Development Work Flow",
      subtitle:
        "A clear, step-by-step process that takes your idea from planning to a fast, secure and scalable product.",
      steps: [
        {
          number: "01",
          title: "Define the requirements",
          body: "Identify key tasks, devices, content and integrations.",
        },
        {
          number: "02",
          title: "Plan the build",
          body: "Agree on the structure, technology and release milestones.",
        },
        {
          number: "03",
          title: "Design the experience",
          body: "Review responsive layouts and key user flows.",
        },
        {
          number: "04",
          title: "Develop and integrate",
          body: "Build the agreed features and connect the required systems.",
        },
        {
          number: "05",
          title: "Test and launch",
          body: "Check critical workflows and supported devices before release.",
        },
        {
          number: "06",
          title: " Hand over and support",
          body: "Provide the agreed access and documentation, and plan maintenance where needed.",
        },
      ],
    },
    techStack: {
      subtitle:"We select a content management system, web framework or mobile stack based on the project.",
      logos: engineeringTools,
    },
    benefits: {
      title: "Benefits of Web and App Development Service",
      subtitle:
        "Fast, secure and scalable digital products that deliver real value for your business.",
      items: [
        {
          eyebrow: "Higher Conversions",
          title: "Give customers a clear way to enquire or buy",
          body: "Build credibility and create a professional online presence that helps your business stand out in a competitive market.",
        },
        {
          eyebrow: "Stronger Engagement",
          title: "Help staff update content where a CMS is included",
          body: "Provide seamless digital experiences that encourage users to interact with your brand and stay connected.",
        },
        {
          eyebrow: "Work Smarter",
          title: "Connect the systems you already use",
          body: "Automate processes, simplify workflows, and improve productivity through custom digital solutions.",
        },
        {
          eyebrow: "Built to Grow",
          title: "Plan for future features from the start",
          body: "Build a flexible foundation that can grow alongside your business and adapt to changing requirements.",
        },
      ],
    },
    faqs: [
      {
        question: "Can you improve our current website or app?",
        answer:
          "Yes. Tell us what you use now and where it falls short, and we’ll assess what can be updated.",
      },
      {
        question: "Can you connect payments or other tools?",
        answer:
          "We can scope payment, booking and other integrations based on the platforms you use.",
      },
      {
        question: "Can you help after launch?",
        answer:
          "Maintenance and updates can be included in your project or scoped separately.",
      },
    ],
    cta: {
      title: "Ready to plan your website or app?",
      body: "Tell us who will use it and what they need to do.",
      action: "Discuss your build",
    },
  },

  "custom-software-solutions": {
    slug: "custom-software-solutions",
    eyebrow: "Custom Software Solutions",
    headline: "Build software around",
    headlineAccent: "the way your team works",
    headlineBreak: true,
    intro:
      "We design and develop internal tools, dashboards and integrations. If your team tracks the same work across spreadsheets, messages and separate apps, we can help bring those steps into one workflow.",
    hero: {
      photo: asset.circleFrame3,
      copyWidth: 512,
      accent: {
        border: "#d2e3c6",
        text: "linear-gradient(to right, #137f5d, #8fda57)",
      },
      mirror: true,
      quoteTitle: "Faster Pages and More Enquiries",
      quoteBody: "Our new website and app went live last month.",
    },
    impact: {
      title: "Our Impact That Drives Results",
      subtitle:
        "Every design decision we make is measured by how well it works for real users.",
      metrics: [
        { value: "10+", label: "Operations dashboards" },
        { value: "50+", label: "CRM and ERP workflows" },
        { value: "100%", label: "System integrations" },
        { value: "10+", label: " Rule-based and AI-assisted automation" },
      ],
    },
    workflow: {
      title: "Our Work Flow",
      subtitle:
        "A clear, step-by-step process that takes your idea from planning to a fast, secure and scalable product.",
      steps: [
        {
          number: "01",
          title: "Map the workflow",
          body: "Review current tasks, handoffs and sources of data with your team.",
        },
        {
          number: "02",
          title: "Define the scope",
          body: "Agree on what the software should handle and who needs access.",
        },
        {
          number: "03",
          title: "Design the screens",
          body: "Prototype the dashboards, forms and steps people will use.",
        },
        {
          number: "04",
          title: "Build and connect",
          body: "Develop the agreed features and integrate existing systems where feasible.",
        },
        {
          number: "05",
          title: "Test with real scenarios",
          body: "Check permissions, data handling and everyday workflows before rollout.",
        },
        {
          number: "06",
          title: "Roll out and hand over",
          body: "Document the workflows and agree on support for future changes.",
        },
      ],
    },
    techStack: {
      subtitle:"We choose the database, integrations and hosting setup around the systems and access your team needs.",
      logos: engineeringTools,
    },
    benefits: {
      title: "Benefits of Custom Software Service",
      subtitle:
        "We align user needs with business objectives to deliver accessible, scalable, and conversion-focused digital experiences.",
      items: [
        {
          eyebrow: "Higher Conversions",
          title: "Reduce repeated data entry",
          body: "Automate repetitive tasks and simplify complex workflows to improve overall efficiency.",
        },
        {
          eyebrow: "Faster Teams",
          title: "Make ownership and status visible",
          body: "Enable teams to work faster and more effectively with tools designed specifically for their needs.",
        },
        {
          eyebrow: "Lower Costs",
          title: "Connect work that lives in separate systems",
          body: "Eliminate unnecessary manual processes and improve resource utilization across departments.",
        },
        {
          eyebrow: "Room to Grow",
          title: "Add new workflows as requirements change",
          body: "Adapt and expand your software as your business grows without major disruptions.",
        },
      ],
    },
    faqs: [
      {
        question: "Can we start with one workflow?",
        answer:
          "Yes. We can scope a small first release around the task that needs attention most.",
      },
      {
        question: "Can you link the software to our existing apps?",
        answer:
          "We first check what access and integrations those tools support, then scope the connection.",
      },
      {
        question: "Can you automate part of a workflow?",
        answer:
          "Yes. We can keep approvals with your team while automating agreed routine steps.",
      },
    ],
    cta: {
      title: "Show us the workflow you want to improve",
      body: "We’ll help you decide which steps to tackle first.",
      action: "Discuss your software project",
    },
  },

  "digital-marketing": {
    slug: "digital-marketing",
    eyebrow: "Digital Marketing",
    headline: "Run campaigns with a clear goal",
    headlineAccent: "and a way to measure it",
    headlineBreak: true,
    intro:
      "We plan and run campaigns to help you reach a specific audience, generate relevant enquiries or test an offer. Together, we decide what to measure before launch.",
    hero: {
      photo: asset.circleFrame4,
      copyWidth: 650,
      accent: {
        border: "#ffd8cd",
        text: "linear-gradient(to right, #d88e0f, #c30065)",
      },
      mirror: true,
      crop: { width: "161.81%", height: "132.74%", left: "-26.38%", top: "-12.41%" },
      quoteTitle: "Our New campaigns went live",
      quoteBody:
        "The Google Ads and Instagram campaigns are bringing in the most leads",
    },
    impact: {
      title: "Strategy That Drives Results",
      subtitle:
        "Data-driven strategies designed to turn attention into real business growth.",
      metrics: [
        { value: "140+", label: "Content and social media" },
        { value: "10+", label: "Paid campaigns" },
        { value: "500+", label: "Landing page messaging" },
        { value: "5+", label: "Campaign tracking and reporting" },
      ],
    },
    workflow: {
      title: "Our Digital Marketing Work Flow",
      subtitle:
        "From strategy to scale, every step is built to deliver measurable results.",
      steps: [
        {
          number: "01",
          title: "Review the audience and offer",
          body: "Understand who you want to reach and why they would act.",
        },
        {
          number: "02",
          title: "Set the campaign plan",
          body: "Agree on channels, budget, messaging and success measures.",
        },
        {
          number: "03",
          title: "Create the campaign assets",
          body: "Prepare the agreed copy, visuals and landing page content.",
        },
        {
          number: "04",
          title: "Launch and check tracking",
          body: "Verify that you can measure the actions you care about.",
        },
        {
          number: "05",
          title: "Review performance",
          body: "Compare reach, enquiries and cost.",
        },
        {
          number: "06",
          title: "Refine the campaign",
          body: "Adjust targeting, creative or spend based on what the data shows",
        },
      ],
    },
    techStack: {
      subtitle:
        "We use platform reporting and analytics to review campaign activity and enquiries.",
      logos: marketingTools,
    },
    benefits: {
      title: "Benefits of Our Digital Marketing Service",
      subtitle:
        "Real advantages that turn online visibility into lasting business growth.",
      items: [
        {
          eyebrow: "Get Noticed",
          title: "Give each campaign a defined goal",
          body: "Reach a larger audience and establish a stronger online presence across multiple digital channels.",
        },
        {
          eyebrow: "Better Leads",
          title: "Reach people within relevant locations or segments",
          body: "Attract potential customers who are genuinely interested in your products or services.",
        },
        {
          eyebrow: "Smart Targeting",
          title: "Compare how messages and formats perform",
          body: "Target specific customer segments based on demographics, interests, behaviors, and buying intent.",
        },
        {
          eyebrow: "Real-Time Insights",
          title: "See which actions your budget supports",
          body: "Track every campaign, interaction, and conversion to gain valuable insights and improve future marketing efforts.",
        },
      ],
    },
    faqs: [
      {
        question: "Can you run ads on Meta and Google?",
        answer:
          "Yes. We recommend channels based on your audience, goal and budget.",
      },
      {
        question: "Can you help create campaign content?",
        answer:
          "Yes. We can scope copy and creative alongside campaign setup and management.",
      },
      {
        question: "How will we track progress?",
        answer:
          "We’ll review campaign performance against the agreed measures.",
      },
    ],
    cta: {
      title: "Plan your next campaign",
      body: "Share your audience, goals and budget with us.",  action: "Discuss your marketing goals"
    },
  },

  "seo-and-sem": {
    slug: "seo-and-sem",
    eyebrow: "SEO & SEM",
    headline: "Help relevant customers",
    headlineAccent: "find you in search",
    intro:
      "We improve the pages people find through organic search and run paid search campaigns for selected queries. Start with a review of your site, your audience and what customers are searching for.",
    hero: {
      photo: asset.circleFrame5,
      copyWidth: 512,
      accent: {
        border: "#d1f3ff",
        text: "linear-gradient(to right, #006ff7, #16b3e8)",
      },
      mirror: false,
      chatTop: 245,
      crop: { width: "177.68%", height: "145.76%", left: "-57.15%", top: "-22.71%" },
      quoteTitle: "Organic traffic keeps climbing.",
      quoteBody:
        "We're now on the first page of Google for our main keywords",
    },
    impact: {
      title: "Strategy That Drives Results",
      subtitle:
        "Data-driven strategies designed to turn attention into real business growth.",
      metrics: [
        { value: "20+", label: "Website and search audit" },
        { value: "100+", label: "Keyword and content planning" },
        { value: "15+", label: "On-page and technical SEO" },
        { value: "10+", label: "Paid search campaigns" },
      ],
    },
    workflow: {
      title: "Our Work Flow",
      subtitle:
        "A clear, step-by-step process that takes your idea from planning to a fast, secure and scalable product.",
      steps: [
        {
          number: "01",
          title: "Audit your site",
          body: "Review search visibility, page structure and technical issues.",
        },
        {
          number: "02",
          title: "Research search terms",
          body: "Identify the terms people use and the intent behind them.",
        },
        {
          number: "03",
          title: "Improve key pages",
          body: "Refine titles, headings, copy and internal links where needed.",
        },
        {
          number: "04",
          title: "Address technical issues",
          body: "Prioritise crawl, indexing, speed and mobile issues identified in the audit.",
        },
        {
          number: "05",
          title: "Run paid search",
          body: "Create ads and align them with relevant keywords and landing pages.",
        },
        {
          number: "06",
          title: "Monitor and refine",
          body: "Review traffic, enquiries and advertising performance over time.",
        },
      ],
    },
    techStack: {
      subtitle:
        "We use search and advertising data to identify issues, monitor visibility and track agreed actions",
      logos: marketingTools,
    },
    benefits: {
      title: "Benefits of Our SEO and SEM Service",
      subtitle:
        "Real advantages that turn online visibility into lasting business growth.",
      items: [
        {
          eyebrow: "Higher Rankings",
          title: "Build visibility for relevant searches ",
          body: "Improve your chances of appearing in front of potential customers when they search for relevant products or services.",
        },
        {
          eyebrow: "Site Health",
          title: "Make key pages easier to find",
          body: "Enhance website speed, usability, and technical health to create a better experience for both users and search engines.",
        },
        {
          eyebrow: "Steady Growth",
          title: "Reach people actively searching for your offer",
          body: "Build sustainable organic visibility while leveraging paid search campaigns for immediate results and business growth.",
        },
        {
          eyebrow: "Smarter Ad Spend",
          title: "Understand where search spend goes",
          body: "Ensure marketing budgets are spent effectively by targeting high-intent audiences and continuously optimizing campaign performance.",
        },
      ],
    },
    faqs: [
      {
        question: "What’s the difference between SEO and paid search?",
        answer:
          "SEO improves organic visibility over time. Paid search displays ads for selected queries within an agreed budget.",
      },
      {
        question: "How soon will we see results?",
        answer:
          "Timing depends on your website, competition and the work involved. We agree on what to measure and when to review it.",
      },
      {
        question: "Can you guarantee a first-page ranking?",
        answer:
          "Search rankings depend on competition, site quality and search engine changes. We’ll show what we can improve and how we’ll measure progress.",
      },
    ],
    cta: {
      title: "Find out where your search visibility can improve",
      body: "Tell us what you sell and who you want to reach.",
      action:"Discuss SEO and paid search"
    },
  },

  "branding-and-creative-design": {
    slug: "branding-and-creative-design",
    eyebrow: "Branding and Creative Design",
    headline: "Give your business a",
    headlineAccent: "recognisable visual identity",
    headlineBreak: true,
    intro:
      "We design logos, visual identities and creative materials that feel consistent wherever customers meet your business, from your website and social pages to brochures and presentations.",
    hero: {
      photo: asset.circleFrame6,
      // Branding's accent gradient has different stops in the design.
      headlineGradient: "linear-gradient(-90deg, #006ff7 0%, #16b3e8 57.617%)",
      copyWidth: 650,
      accent: {
        border: "#f3e3ff",
        textImage: asset.brandingAndCreativeDesign2,
      },
      mirror: false,
      chatTop: 245,
      crop: { width: "148.75%", height: "122.03%", left: "-22.18%", top: "-5.25%" },
      quoteTitle: "We launched the new brand identity,",
      quoteBody: "Customers keep complimenting our logo and the new look.",
    },
    impact: {
      title: "Strategy That Drives Results",
      subtitle: "Proof that great design builds brands people trust and remember.",
      metrics: [
        { value: "20+", label: "Logo and visual identity" },
        { value: "50+", label: "Colour, typography and brand guidelines" },
        { value: "500+", label: "Social and campaign creative" },
        { value: "8+", label: "Print and presentation materials" },
      ],
    },
    workflow: {
      title: "Our Branding & Design Work Flow",
      subtitle:
        "A thoughtful process that takes your brand from first idea to a confident, consistent identity.",
      steps: [
        {
          number: "01",
          title: "Discover",
          body: "Learn what your business does, who it serves and how it should come across.",
        },
        {
          number: "02",
          title: "Set the creative direction",
          body: "Agree on a direction before developing detailed concepts.",
        },
        {
          number: "03",
          title: "Design the identity",
          body: "Explore logo, type and colour options for the agreed direction.",
        },
        {
          number: "04",
          title: "Apply the identity",
          body: "Show how it works on selected materials and refine it with your feedback.",
        },
        {
          number: "05",
          title: "Document the system",
          body: "Set out how to use the logo, colours and typography consistently.",
        },
        {
          number: "06",
          title: "Deliver the assets",
          body: "Supply the agreed formats and materials for print and digital use.",
        },
      ],
    },
    techStack: {
      subtitle:
        "We use design and illustration tools to create, test and prepare brand assets for their intended channels.",
      logos: designTools,
    },
    benefits: {
      title: "Benefits of Branding and Creative Design Service",
      subtitle: "How thoughtful design turns visitors into happy, loyal customers.",
      items: [
        {
          eyebrow: "Memorable Brand",
          title: "Make your business easier to recognise ",
          body: "Create a memorable identity that helps customers easily recognize and remember your business.",
        },
        {
          eyebrow: "Trusted Brand",
          title: "Give all materials a consistent look",
          body: "A professional and consistent brand presence helps build confidence among customers, partners, and stakeholders.",
        },
        {
          eyebrow: "Unique Identity",
          title: "Equip your team with clear usage guidelines",
          body: "Stand out in crowded markets with a unique visual identity and clear brand positioning.",
        },
        {
          eyebrow: "Premium Image",
          title: "Prepare artwork for the channels you use",
          body: "Professional branding can elevate how customers perceive your products, services, and overall business.",
        },
      ],
    },
    faqs: [
      {
        question: "Can you refresh an existing brand?",
        answer:
          "Yes. We can review your current identity and agree on what to retain or update.",
      },
      {
        question: "Can we hire you for campaign materials only?",
        answer:
          "Yes. Share your guidelines and tell us which materials you need.",
      },
      {
        question: "What files do we receive?",
        answer:
          "We agree on the deliverables up front and provide the formats needed for the selected uses.",
      },
    ],
    cta: {
      title: "Build a brand your team can use consistently",
      body: "Show us where your identity needs to work.",
      action: "Discuss your branding project",
    },
  },
};

/** Shared across every service page in the design. */
export const serviceFaqs = [
  {
    question: "Can you redesign an existing product?",
    answer:
      "Yes. We can review an existing website or app and prioritise the journeys that need attention.",
  },
  {
    question: "Can you design a product before it’s built?",
    answer:
      "Yes. We can create and review a clickable prototype before development.",
  },
  {
    question: "What do we receive at handover?",
    answer:
      "The agreed Figma layouts, components and notes for your development team",
  },
];
