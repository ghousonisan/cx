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
    headline: "User-focused solutions for",
    headlineAccent: "Digital experiences.",
    intro:
      "From first impression to final conversion, we build digital experiences that attract attention, create engagement, and move your business forward.",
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
        { value: "15+", label: "Projects Designed" },
        { value: "500+", label: "Screens Designed" },
        { value: "10+", label: "Happy Clients" },
        { value: "100%", label: "Client Satisfaction" },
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
          title: "Discovery & User Research",
          body: "We start by understanding your goals, audience and user needs, to shape the design strategy.",
        },
        {
          number: "03",
          title: "IA & User Flow Planning",
          body: "We structure content and navigation into a clear, intuitive journey that’s easy to follow.",
          // Drawn 339px wide in the design (every other card is 332px).
          width: 339,
        },
        {
          number: "04",
          title: "Wireframing",
          body: "Early wireframes shape layout and content, so you can review ideas before visual design.",
          // This body is set in the medium weight in the design.
          bodyWeight: 500,
        },
        {
          number: "05",
          title: "UI Design & Prototyping",
          body: "We turn wireframes into interfaces and clickable prototypes, so you can try the product before development.",
        },
        {
          number: "06",
          title: "Usability Testing",
          body: "We test designs with real feedback, then refine them for the best possible user experience.",
        },
        {
          number: "07",
          title: "Design Handoff",
          body: "We hand over final designs, specs and documentation for a smooth, consistent build.",
        },
      ],
    },
    techStack: {
      subtitle:
        "The design and prototyping tools we use to create intuitive, user-friendly experiences.",
      logos: designTools,
    },
    benefits: {
      title: "Benefits of Our UI/UX Service",
      subtitle: "How thoughtful design turns visitors into happy, loyal customers.",
      items: [
        {
          eyebrow: "Higher Conversions",
          title: "Improved Conversion Rates",
          body: "Strategic design decisions help guide users toward important actions such as purchases, inquiries, registrations, or subscriptions.",
        },
        {
          eyebrow: "Smoother Journeys",
          title: "Reduce User Frustration",
          body: "Clear navigation, intuitive workflows, and thoughtful design reduce confusion and improve overall usability.",
        },
        {
          eyebrow: "Happier Users",
          title: "Improved User Satisfaction",
          body: "Well-designed interfaces encourage users to spend more time interacting with your platform and exploring its features.",
        },
        {
          eyebrow: "Wider Adoption",
          title: "Increase Product Adoption",
          body: "User-friendly experiences encourage customers and teams to embrace and continue using your digital products.",
        },
      ],
    },
    cta: {
      title: "Ready to Design Experiences Users Love?",
      body: "Let's turn your ideas into intuitive, user-friendly designs that engage your audience and grow your business.",
    },
  },

  "web-and-app-development": {
    slug: "web-and-app-development",
    eyebrow: "Web and App Development",
    headline: "Building Digital Solutions That",
    headlineAccent: "Drive Growth",
    intro:
      "We create secure, scalable, and high-performing websites and mobile applications that elevate user experiences, streamline business operations, and support your long-term growth.",
    hero: {
      photo: asset.circleFrame2,
      copyWidth: 512,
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
        { value: "20+", label: "Websites & Apps Launched" },
        { value: "8+", label: "Industries Served" },
        { value: "<3s", label: "Average Page Load Time" },
        { value: "24/7", label: "Support After Launch" },
      ],
    },
    workflow: {
      title: "Our Web and App Development Work Flow",
      subtitle:
        "A clear, step-by-step process that takes your idea from planning to a fast, secure and scalable product.",
      steps: [
        {
          number: "01",
          title: "Requirement Analysis",
          body: "We start by understanding your goals, audience and requirements to plan the right features and strategy.",
        },
        {
          number: "02",
          title: "Planning & Architecture",
          body: "A clear roadmap covering structure, technology and timelines, built for long-term success.",
        },
        {
          number: "03",
          title: "UI/UX Design",
          body: "We design intuitive, on-brand screens that are easy to use and accessible to everyone.",
        },
        {
          number: "04",
          title: "Development",
          body: "We turn approved designs into fast, reliable and scalable products using modern technology.",
        },
        {
          number: "05",
          title: "Testing and Launch",
          body: "We test performance, security and usability, then launch your product smoothly and securely.",
        },
        {
          number: "06",
          title: "Support & Maintenance",
          body: "We keep your platform secure, fast and up to date with ongoing support and maintenance.",
        },
      ],
    },
    techStack: {
      subtitle:
        "The tools and technologies we use to build fast, secure and scalable solutions.",
      logos: engineeringTools,
    },
    benefits: {
      title: "Benefits of Web and App Development Service",
      subtitle:
        "Fast, secure and scalable digital products that deliver real value for your business.",
      items: [
        {
          eyebrow: "Higher Conversions",
          title: "Establish a Strong Digital Presence",
          body: "Build credibility and create a professional online presence that helps your business stand out in a competitive market.",
        },
        {
          eyebrow: "Stronger Engagement",
          title: "Improve Customer Engagement",
          body: "Provide seamless digital experiences that encourage users to interact with your brand and stay connected.",
        },
        {
          eyebrow: "Work Smarter",
          title: "Enhance Business Efficiency",
          body: "Automate processes, simplify workflows, and improve productivity through custom digital solutions.",
        },
        {
          eyebrow: "Built to Grow",
          title: "Support Future Scalability",
          body: "Build a flexible foundation that can grow alongside your business and adapt to changing requirements.",
        },
      ],
    },
    cta: {
      title: "Ready to Build Your Website or App?",
      body: "Let's create a fast, secure and scalable digital product that grows with your business.",
    },
  },

  "custom-software-solutions": {
    slug: "custom-software-solutions",
    eyebrow: "Custom Software Solutions",
    // The design sets the whole Custom Software headline in one navy run.
    headline: "Custom Software, Built for Your Business",
    headlineAccent: "",
    intro:
      "Successful businesses need more than generic tools. Custom software streamlines workflows, improves operational efficiency, and provides the flexibility to adapt as your business grows.",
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
        { value: "10+", label: "Custom Solutions Built" },
        { value: "50+", label: "Workflows Automated" },
        { value: "100%", label: "Tailored to Your Business" },
        { value: "10+", label: "Happy Clients" },
      ],
    },
    workflow: {
      title: "Our Work Flow",
      subtitle:
        "A clear, step-by-step process that takes your idea from planning to a fast, secure and scalable product.",
      steps: [
        {
          number: "01",
          title: "Requirement Analysis",
          body: "We start by understanding your processes, challenges and goals to find where custom software adds real value.",
        },
        {
          number: "02",
          title: "Planning & Architecture",
          body: "We plan the roadmap, workflows and architecture for software that grows with you.",
        },
        {
          number: "03",
          title: "UI/UX Design",
          body: "We design intuitive dashboards and workflows that make complex tasks simple and productive.",
        },
        {
          number: "04",
          title: "Development",
          body: "We turn approved designs into fast, reliable and scalable products using modern technology.",
        },
        {
          number: "05",
          title: "Testing and Launch",
          body: "We test performance, security and usability, then launch your product smoothly and securely.",
        },
        {
          number: "06",
          title: "Support & Maintenance",
          body: "We keep your platform secure, fast and up to date with ongoing support and maintenance.",
        },
      ],
    },
    techStack: {
      subtitle:
        "The tools and technologies we use to build fast, secure and scalable solutions.",
      logos: engineeringTools,
    },
    benefits: {
      title: "Benefits of Custom Software Service",
      subtitle:
        "We align user needs with business objectives to deliver accessible, scalable, and conversion-focused digital experiences.",
      items: [
        {
          eyebrow: "Higher Conversions",
          title: "Streamline Business Operations",
          body: "Automate repetitive tasks and simplify complex workflows to improve overall efficiency.",
        },
        {
          eyebrow: "Faster Teams",
          title: "Improve Productivity",
          body: "Enable teams to work faster and more effectively with tools designed specifically for their needs.",
        },
        {
          eyebrow: "Lower Costs",
          title: "Reduce Operational Costs",
          body: "Eliminate unnecessary manual processes and improve resource utilization across departments.",
        },
        {
          eyebrow: "Room to Grow",
          title: "Increase Scalability",
          body: "Adapt and expand your software as your business grows without major disruptions.",
        },
      ],
    },
    cta: {
      title: "Ready to Build Software That Fits Your Business?",
      body: "Let's create custom software that simplifies your workflows, saves time and scales as you grow.",
    },
  },

  "digital-marketing": {
    slug: "digital-marketing",
    eyebrow: "Digital Marketing",
    headline: "Building Digital Solutions That",
    headlineAccent: "Drive Growth",
    intro:
      "We combine creativity, data and strategy to help your business stand out online, attract the right customers and achieve measurable growth.",
    hero: {
      photo: asset.circleFrame4,
      copyWidth: 512,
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
        { value: "140+", label: "Campaigns Launched" },
        { value: "10+", label: "Clients Onboarded" },
        { value: "500+", label: "Creatives Delivered" },
        { value: "5+", label: "Platforms Managed" },
      ],
    },
    workflow: {
      title: "Our Digital Marketing Work Flow",
      subtitle:
        "From strategy to scale, every step is built to deliver measurable results.",
      steps: [
        {
          number: "01",
          title: "Business & Audience Analysis",
          body: "We study your business, competitors and audience to find the best channels to reach your customers.",
        },
        {
          number: "02",
          title: "Strategy Development",
          body: "We build a custom strategy with clear goals, targeting, content plans and budgets.",
        },
        {
          number: "03",
          title: "Campaign Creation",
          body: "We create eye-catching ads, landing pages and content that grab attention and drive engagement.",
        },
        {
          number: "04",
          title: "Campaign Launch",
          body: "We create and launch targeted campaigns across Google, Meta, social media and digital platforms, continuously optimizing performance to maximize reach, engagement and conversions.",
        },
        {
          number: "05",
          title: "Performance Monitoring",
          body: "Real-time analytics and constant optimization for maximum return on investment.",
        },
        {
          number: "06",
          title: "Continuous Growth & Scaling",
          body: "We scale what works, expand your reach and sharpen targeting for long-term growth.",
        },
      ],
    },
    techStack: {
      subtitle:
        "The tools and technologies we use to build fast, secure and scalable solutions.",
      logos: marketingTools,
    },
    benefits: {
      title: "Benefits of Our Digital Marketing Service",
      subtitle:
        "Real advantages that turn online visibility into lasting business growth.",
      items: [
        {
          eyebrow: "Get Noticed",
          title: "Increase Brand Awareness",
          body: "Reach a larger audience and establish a stronger online presence across multiple digital channels.",
        },
        {
          eyebrow: "Better Leads",
          title: "Generate Quality Leads",
          body: "Attract potential customers who are genuinely interested in your products or services.",
        },
        {
          eyebrow: "Smart Targeting",
          title: "Reach the Right Audience",
          body: "Target specific customer segments based on demographics, interests, behaviors, and buying intent.",
        },
        {
          eyebrow: "Real-Time Insights",
          title: "Measure Performance Accurately",
          body: "Track every campaign, interaction, and conversion to gain valuable insights and improve future marketing efforts.",
        },
      ],
    },
    cta: {
      title: "Ready to Grow Your Brand Online?",
      body: "Let's create data-driven campaigns that reach the right audience, generate quality leads and drive measurable growth.",
    },
  },

  "seo-and-sem": {
    slug: "seo-and-sem",
    eyebrow: "SEO & SEM",
    headline: "SEO & SEM Services That Turn",
    headlineAccent: "Searches Into Sales",
    intro:
      "We combine organic SEO and targeted paid ads, so your business gets found faster, attracts quality traffic and keeps growing.",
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
        { value: "20+", label: "SEO Audits Completed" },
        { value: "100+", label: "Keywords Targeted" },
        { value: "15+", label: "Ad Campaigns Managed" },
        { value: "10+", label: "Happy Clients" },
      ],
    },
    workflow: {
      title: "Our Work Flow",
      subtitle:
        "A clear, step-by-step process that takes your idea from planning to a fast, secure and scalable product.",
      steps: [
        {
          number: "01",
          title: "Website Audit",
          body: "We review your site's search performance, technical health, content and competitors to find what needs improving.",
        },
        {
          number: "02",
          title: "Keyword Research",
          body: "We find the keywords your audience searches for and focus on the ones that drive traffic and conversions.",
        },
        {
          number: "03",
          title: "On-Page SEO Optimization",
          body: "We optimize content, metadata, headings and internal links to boost visibility and user experience.",
        },
        {
          number: "04",
          title: "Technical SEO Improvements",
          body: "We fix speed, mobile, indexing and site structure issues so search engines can crawl and rank your site.",
        },
        {
          number: "05",
          title: "Search Advertising",
          body: "We create targeted search ads that reach customers when they're actively searching for what you offer.",
        },
        {
          number: "06",
          title: "Performance Monitoring",
          body: "We monitor rankings, traffic and ad performance, and refine strategies with real-time data.",
        },
      ],
    },
    techStack: {
      subtitle:
        "The tools and technologies we use to build fast, secure and scalable solutions.",
      logos: marketingTools,
    },
    benefits: {
      title: "Benefits of Our SEO and SEM Service",
      subtitle:
        "Real advantages that turn online visibility into lasting business growth.",
      items: [
        {
          eyebrow: "Higher Rankings",
          title: "Increase Search Engine Visibility",
          body: "Improve your chances of appearing in front of potential customers when they search for relevant products or services.",
        },
        {
          eyebrow: "Site Health",
          title: "Improve Website Performance",
          body: "Enhance website speed, usability, and technical health to create a better experience for both users and search engines.",
        },
        {
          eyebrow: "Steady Growth",
          title: "Achieve Long-Term Growth",
          body: "Build sustainable organic visibility while leveraging paid search campaigns for immediate results and business growth.",
        },
        {
          eyebrow: "Smarter Ad Spend",
          title: "Maximize Advertising ROI",
          body: "Ensure marketing budgets are spent effectively by targeting high-intent audiences and continuously optimizing campaign performance.",
        },
      ],
    },
    cta: {
      title: "Ready to Get Found by the Right Customers?",
      body: "Let's boost your search visibility with SEO and SEM strategies that drive quality traffic, leads and measurable growth.",
    },
  },

  "branding-and-creative-design": {
    slug: "branding-and-creative-design",
    eyebrow: "Branding and Creative Design",
    headline: "Creative Design That Brings Your",
    headlineAccent: "Brand to Life",
    intro:
      "Our Branding & Creative Design services help businesses establish a unique identity that stands out in competitive markets.",
    hero: {
      photo: asset.circleFrame6,
      // Branding's accent gradient has different stops in the design.
      headlineGradient: "linear-gradient(-90deg, #006ff7 0%, #16b3e8 57.617%)",
      copyWidth: 512,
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
        { value: "20+", label: "Brands Created" },
        { value: "50+", label: "Logos Designed" },
        { value: "500+", label: "Creatives Delivered" },
        { value: "8+", label: "Industries Served" },
      ],
    },
    workflow: {
      title: "Our Branding & Design Work Flow",
      subtitle:
        "A thoughtful process that takes your brand from first idea to a confident, consistent identity.",
      steps: [
        {
          number: "01",
          title: "Brand Discovery & Research",
          body: "We study your business, audience and competitors to find what makes your brand unique.",
        },
        {
          number: "02",
          title: "Brand Strategy Development",
          body: "We define your positioning, personality, messaging and visual direction for a consistent brand.",
        },
        {
          number: "03",
          title: "Visual Identity Design",
          body: "We design your logo, typography, colors and icons to reflect your brand's character.",
        },
        {
          number: "04",
          title: "Creative Asset Development",
          body: "We create social posts, brochures, banners and presentations that strengthen your brand everywhere.",
        },
        {
          number: "05",
          title: "Guidelines & Documentation",
          body: "Clear guidelines that keep your visuals and messaging consistent across every touchpoint.",
        },
        {
          number: "06",
          title: "Launch & Support",
          body: "We keep your platform secure, fast and up to date with ongoing support and maintenance.",
        },
      ],
    },
    techStack: {
      subtitle:
        "The design and prototyping tools we use to create intuitive, user-friendly experiences.",
      logos: designTools,
    },
    benefits: {
      title: "Benefits of Branding and Creative Design Service",
      subtitle: "How thoughtful design turns visitors into happy, loyal customers.",
      items: [
        {
          eyebrow: "Memorable Brand",
          title: "Build Strong Brand Recognition",
          body: "Create a memorable identity that helps customers easily recognize and remember your business.",
        },
        {
          eyebrow: "Trusted Brand",
          title: "Establish Trust & Credibility",
          body: "A professional and consistent brand presence helps build confidence among customers, partners, and stakeholders.",
        },
        {
          eyebrow: "Unique Identity",
          title: "Differentiate From Competitors",
          body: "Stand out in crowded markets with a unique visual identity and clear brand positioning.",
        },
        {
          eyebrow: "Premium Image",
          title: "Increase Perceived Value",
          body: "Professional branding can elevate how customers perceive your products, services, and overall business.",
        },
      ],
    },
    cta: {
      title: "Ready to Build a Brand People Remember?",
      body: "Let's create a bold, consistent brand identity that sets you apart and connects with your audience.",
    },
  },
};

/** Shared across every service page in the design. */
export const serviceFaqs = [
  {
    question: "Where do we start if we only have an idea?",
    answer:
      "Right there is fine. We begin with a short discovery call to understand your goals, audience and budget, then turn the idea into a clear scope and roadmap — so you know what gets built, in what order, and what it will cost before any work starts.",
  },
  {
    question: "Which services can I combine in one project?",
    answer:
      "Any of them. Many clients pair UI/UX design with web or app development, or branding with digital marketing and SEO. Working with one team means the design, code and marketing stay consistent instead of being pieced together from different vendors.",
  },
  {
    question: "Will I be able to see progress while you work?",
    answer:
      "Yes. You get a clear plan up front, regular check-ins and working previews at each milestone, so you can give feedback early instead of waiting for one big reveal at the end.",
  },
  {
    question: "What happens after my project goes live?",
    answer:
      "We don't disappear at launch. We run final quality checks, help you go live safely, and offer ongoing support and improvements so your product keeps performing as your business grows.",
  },
  {
    question: "How long does a CX project take?",
    answer:
      "It depends on scope. A focused design sprint can run a few weeks, while a full product build typically runs a few months. You get a clear roadmap with timelines during the planning phase.",
  },
];
