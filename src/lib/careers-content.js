

export const jobCategories = [
  {
    slug: "design",
    name: "Design",
    blurb: "Turn business needs into clear interfaces and visual assets.",
    jobs: [
      {
        slug: "ui-ux-design-intern",
        title: "UI/UX Design Intern",
        type: "Internship with a full-time opportunity",
        experience: "0 - 1 Years",
        workMode: "Onsite",
        overview:
          "Work alongside our product designers on real client projects, from early research and wireframes through to polished interfaces and prototypes.",
        responsibilities: [
          "Support user research, competitor analysis and persona work",
          "Translate requirements into wireframes and user flows",
          "Design screens in Figma that follow our design system",
          "Build clickable prototypes for review and usability testing",
          "Prepare design specs and assets for developer handoff",
        ],
        qualifications: [
          "A degree or ongoing studies in Design, HCI or a related field",
          "Working knowledge of Figma",
          "An eye for layout, typography and colour",
          "A portfolio of academic or personal projects",
        ],
      },
      {
        slug: "graphic-designer-intern",
        title: "Graphic Design Intern",
        type: "Internship with a full-time opportunity",
        experience: "0 - 1 Years",
        workMode: "Onsite",
        overview:
          "Produce brand and campaign creative across social, print and digital for our clients, guided by our senior designers.",
        responsibilities: [
          "Design social posts, banners and campaign creatives",
          "Support brand identity work such as logos and style guides",
          "Adapt creatives across formats and channels",
          "Keep brand assets organised and consistent",
        ],
        qualifications: [
          "A degree or ongoing studies in Visual Communication, Design or a related field",
          "Working knowledge of Illustrator, Photoshop or Canva",
          "A strong sense of composition and brand consistency",
          "A portfolio of academic or personal projects",
        ],
      },
    ],
  },
  {
    slug: "development",
    name: "Development",
    blurb:
      "Build and maintain websites, apps and tools that clients use every day.",
    jobs: [
      {
        slug: "senior-full-stack-developer",
        title: "Senior Full Stack Developer",
        type: "Full-time",
        experience: "2 Years",
        workMode: "On-site in Tiruchirappalli",
        overview:
          "Build and maintain web applications across the frontend and backend. You’ll work with designers and developers to turn requirements into working features, review technical decisions and help the team deliver reliable releases.",
        responsibilities: [
          "Build responsive interfaces and connect them to backend services.",
          "Design and maintain APIs, application logic and database integrations.",
          "Test, debug and document features so the team can maintain them.",
          "Review code and discuss implementation decisions with the team.",
        ],
        qualifications: [
          "Experience delivering web application features across frontend and backend.",
          "Working knowledge of JavaScript, React, Node.js and REST APIs.",
          "Experience with a database such as MongoDB or MySQL and with Git-based collaboration.",
          "Examples of shipped features or a portfolio that shows your contribution.",
        ],
      },
      {
        slug: "frontend-developer",
        title: "Frontend Developer",
        type: "Internship with a full-time opportunity",
        experience: "0 - 1 Years",
        workMode: "Onsite",
        overview:
          "Turn designs into fast, accessible interfaces and help keep our component library consistent across projects.",
        responsibilities: [
          "Build responsive interfaces from Figma designs",
          "Work with reusable components and design tokens",
          "Make sure pages perform well and meet accessibility basics",
          "Test and fix issues across browsers and devices",
          "Use Git for version control and team collaboration",
        ],
        qualifications: [
          "A degree or ongoing studies in Computer Science, IT or a related field",
          "Good knowledge of HTML, CSS and JavaScript",
          "Experience with at least one frontend framework, such as React",
          "Familiarity with Git",
          "Projects on GitHub or a portfolio are a plus",
        ],
      },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    blurb: "Help plan content, run campaigns and review performance.",
    jobs: [
      {
        slug: "junior-digital-marketing-executive",
        title: "Junior Digital Marketing Executive",
        type: "Full-time opportunity",
        experience: "0 - 2 Years",
        workMode: "Onsite",
        overview:
          "Run and optimise campaigns across search and social for our clients, and report on what is working.",
        responsibilities: [
          "Plan and launch campaigns across Google, Meta and other channels",
          "Write ad copy and brief creatives for campaigns",
          "Monitor spend, reach and conversions, and optimise continuously",
          "Prepare performance reports for clients",
          "Support SEO work such as keyword research and on-page updates",
        ],
        qualifications: [
          "A degree or ongoing studies in Marketing, Communications or a related field",
          "Familiarity with Google Ads, Meta Ads Manager or Google Analytics",
          "Comfortable working with numbers and campaign data",
          "Clear written communication in English",
        ],
      },
    ],
  },
];

export function findJob(categorySlug, jobSlug) {
  const category = jobCategories.find((c) => c.slug === categorySlug);
  const job = category?.jobs.find((j) => j.slug === jobSlug);
  return category && job ? { category, job } : null;
}

export const allJobs = jobCategories.flatMap((category) =>
  category.jobs.map((job) => ({ category, job })),
);
