import type { Metadata } from "next";
import Image from "next/image";

import { asset } from "@/lib/assets";
import {
  Container,
  PrimaryButton,
  SectionHeading,
  cx,
} from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "From websites to automation, we combine strategy and innovation to help you establish a stronger digital presence and run a smarter business.",
};

/* ---------------------------------------------------------------- *
 * Hero — three concentric orbits carrying the tools we work with.
 * ---------------------------------------------------------------- */

const orbits = [
  {
    ring: asset.ellipse3,
    size: 226.82,
    duration: "34s",
    logos: [
      { icon: asset.figmaLogomark, label: "Figma" },
      { icon: asset.miroLogomark, label: "Miro" },
      { icon: asset.sketchLogomark, label: "Sketch" },
      { icon: asset.illustrator, label: "Illustrator" },
      { icon: asset.photoshop, label: "Photoshop" },
      { icon: asset.canvaLogomark, label: "Canva" },
    ],
  },
  {
    ring: asset.ellipse4,
    size: 301.79,
    duration: "46s",
    logos: [
      { icon: asset.appsCodingHtml5, label: "HTML5" },
      { icon: asset.appsCodingCss3, label: "CSS3" },
      { icon: asset.appsCodingJs, label: "JavaScript" },
      { icon: asset.logosNextjsOriginal, label: "Next.js" },
      { icon: asset.group, label: "React" },
      { icon: asset.codePenLogomark, label: "CodePen" },
    ],
  },
  {
    ring: asset.ellipse5,
    size: 386.7,
    duration: "58s",
    logos: [
      { icon: asset.semrushLogomark, label: "Semrush" },
      { icon: asset.bufferLogomark, label: "Buffer" },
      { icon: asset.ahref, label: "Ahrefs" },
      { icon: asset.googleAds, label: "Google Ads" },
      { icon: asset.googleAnalyticsLogomark, label: "Google Analytics" },
      { icon: asset.mailchimpLogomark, label: "Mailchimp" },
    ],
  },
];

function Orbits() {
  return (
    <div className="relative mx-auto size-[387px] shrink-0 scale-90 sm:scale-100">
      {orbits.map((orbit) => (
        <div
          key={orbit.ring}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: orbit.size, height: orbit.size }}
        >
          <Image src={orbit.ring} alt="" fill sizes="400px" />
          {orbit.logos.map((logo, index) => {
            const angle = (index / orbit.logos.length) * 2 * Math.PI;
            const radius = orbit.size / 2;
            return (
              <span
                key={logo.label}
                className="absolute flex size-[34px] items-center justify-center rounded-full border-[0.4px] border-neutral-300 bg-white drop-shadow-[0_0.5px_1.6px_rgba(0,0,0,0.11)]"
                style={{
                  left: `calc(50% + ${Math.cos(angle) * radius}px - 17px)`,
                  top: `calc(50% + ${Math.sin(angle) * radius}px - 17px)`,
                }}
              >
                <Image
                  src={logo.icon}
                  alt={logo.label}
                  width={19}
                  height={19}
                  className="size-[19px] object-contain"
                />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- *
 * Content
 * ---------------------------------------------------------------- */

const metrics = [
  {
    value: "15+",
    label: "Projects Delivered",
    body: "From websites to Products, each project delivered with precision and purpose.",
  },
  {
    value: "98%",
    label: "Client Satisfaction",
    body: "Built on trust, communication, and solutions that truly meet business goals.",
  },
  {
    value: "8+",
    label: "Industries Served",
    body: "Partnering with businesses across diverse sectors to drive digital growth.",
  },
  {
    value: "3+",
    label: "Years of Experience",
    body: "Years spent helping businesses build, scale, and succeed through technology.",
  },
];

const differentiators = [
  {
    icon: asset.checkmarkBadge01,
    title: "Affordable, Without Cutting Corners",
    body: "High-quality technology made accessible to startups and growing businesses, not just enterprises with big budgets.",
  },
  {
    icon: asset.ticTacToe,
    title: "Strategy Before Code",
    body: "We start by understanding your business goals, not your feature list — every project begins with strategy.",
  },
  {
    icon: asset.autoConversations,
    title: "Built to Scale With You",
    body: "Every solution and service is engineered for future growth and development, so you won’t outgrow what we build.",
  },
  {
    icon: asset.layers01,
    title: "One Team, Every Solution",
    body: "Websites, apps, CRM, ERP and automation — one partner across your entire digital stack, not a patchwork of vendors.",
  },
];

type GrowthPanel = {
  title: string;
  body: string;
  caption: string;
  stats: { label: string; value: string; icon?: string }[];
};

const growth: GrowthPanel[] = [
  {
    title: "Build a strong digital presence",
    body: "Build a strong and professional digital presence that reflects your brand identity and connects with your target audience.",
    caption: "Increased by 12% This Month",
    stats: [{ label: "Total Visitors", value: "980" }],
  },
  {
    title: "Reach more customers online",
    body: "Expand your reach across digital channels, connect with the right audience, and turn potential customers into loyal clients.",
    caption: "Across every channel",
    stats: [
      { label: "New Leads", value: "500+" },
      { label: "Bookings", value: "3K+" },
      { label: "Orders", value: "1K+" },
      { label: "Reach", value: "1k+" },
    ],
  },
  {
    title: "Automate business processes",
    body: "Simplify repetitive tasks with smart automation to save time, reduce manual effort, and streamline your business operations.",
    caption: "Developers Meet",
    stats: [
      { label: "Invite Send", value: "—", icon: asset.userRoundPlus },
      { label: "Dates Booked", value: "—", icon: asset.appointment02 },
    ],
  },
  {
    title: "Increase brand visibility",
    body: "Boost your brand’s visibility across digital platforms, reach the right audience, and build lasting brand recognition.",
    caption: "Social Media Management",
    stats: [
      { label: "New Connections", value: "50+" },
      { label: "Total Views", value: "100K+" },
      { label: "Video Shares", value: "—" },
    ],
  },
  {
    title: "Generate measurable business results",
    body: "Track key performance metrics, measure your growth, and make data-driven decisions that deliver tangible business outcomes.",
    caption: "Key Performance Indicators",
    stats: [
      { label: "Total Revenue", value: "₹43,333", icon: asset.walletMinimal },
      { label: "New Customers", value: "345", icon: asset.users },
      { label: "Conversion Rate", value: "8.94%", icon: asset.chartUp },
    ],
  },
];

const builds = [
  {
    icon: asset.webDesign02,
    title: "Websites and Apps",
    body: "Clean, responsive websites designed to represent your brand clearly across every device.",
  },
  {
    icon: asset.code,
    title: "Custom Software Solutions",
    body: "Software engineered from the ground up to match your business’s unique needs and processes.",
  },
  {
    icon: asset.database,
    title: "CRM & ERP Systems",
    body: "One connected system to manage customer relationships and business operations efficiently.",
  },
  {
    icon: asset.artificialIntelligence06,
    title: "AI-Powered Automation",
    body: "AI automation that streamlines repetitive workflows, saving time and reducing human error.",
  },
  {
    icon: asset.marketing,
    title: "Digital Marketing Campaigns",
    body: "Data-driven marketing strategies that help you reach the right audience and grow steadily.",
  },
  {
    icon: asset.paintBoard,
    title: "Branding-Creative Designs",
    body: "Brand identities crafted to reflect who you are and make a lasting impression on customers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section
        className="mx-auto w-full max-w-[1440px] rounded-b-[72px] px-6 py-20 lg:px-25"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(255, 255, 255) 44.128%, rgb(248, 248, 248) 100%)",
        }}
      >
        <Container className="flex flex-col items-center justify-between gap-16 lg:flex-row">
          <div className="flex w-full max-w-[555px] flex-col gap-6">
            <span className="w-fit rounded-[60px] border border-navy bg-white/20 px-7 py-2 text-[12px] text-navy">
              About Us
            </span>
            <h1 className="text-[32px] leading-tight font-medium text-navy md:text-h1">
              We build technology that moves{" "}
              <span className="text-gradient-brand">Businesses forward</span>
            </h1>
            <p className="text-[17px] text-body md:text-h6">
              From websites to automation, we combine strategy and innovation to
              help you establish a stronger digital presence and run a smarter
              business.
            </p>
            <PrimaryButton href="/contact" className="w-fit">
              Start a Project
            </PrimaryButton>
          </div>

          <Orbits />
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            title={
              <>
                Everything we create is designed with{" "}
                <span className="text-gradient-brand">growth in mind.</span>
              </>
            }
            subtitle="From startups to growing enterprises, our work speaks through the numbers behind it."
            className="mx-auto max-w-[740px]"
          />

          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col gap-3 rounded-[24px] border border-neutral-300 p-6"
              >
                <dt className="bg-linear-to-b from-blue to-cyan bg-clip-text text-[32px] font-medium text-transparent">
                  {metric.value}
                </dt>
                <dd className="flex flex-col gap-2">
                  <span className="text-[18px] font-semibold text-heading">
                    {metric.label}
                  </span>
                  <span className="text-[15px] text-body">{metric.body}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-white-2 py-20">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            title="Built Different, Built for You"
            subtitle="From first idea to final launch and beyond, we stay with you at every step."
            className="mx-auto max-w-[700px]"
          />

          <ul className="grid gap-4 md:grid-cols-2">
            {differentiators.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-6 rounded-[32px] bg-white p-6 shadow-[0_0_17.9px_0_rgba(0,0,0,0.07)]"
              >
                <span className="flex size-10 items-center justify-center rounded-[9.455px] bg-linear-to-r from-navy to-royal">
                  <Image
                    src={item.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10"
                  />
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[18px] font-semibold text-heading">
                    {item.title}
                  </h3>
                  <p className="text-[16px] text-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col gap-16">
          <SectionHeading
            title="We Focus on Your Digital Growth"
            subtitle="We believe technology should simplify business operations and create opportunities for growth."
            className="mx-auto max-w-[700px]"
          />

          <ul className="flex flex-col gap-16">
            {growth.map((panel, index) => (
              <li
                key={panel.title}
                className={cx(
                  "flex flex-col items-center gap-10 lg:gap-20",
                  index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row",
                )}
              >
                <div className="flex w-full max-w-[460px] shrink-0 flex-col gap-4 rounded-[28px] border border-neutral-300 bg-white-2 p-8">
                  <p className="text-[14px] text-body">{panel.caption}</p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {panel.stats.map((stat) => (
                      <li
                        key={stat.label}
                        className="flex items-center gap-3 rounded-[16px] bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
                      >
                        {stat.icon ? (
                          <Image
                            src={stat.icon}
                            alt=""
                            width={20}
                            height={20}
                            className="size-5 shrink-0"
                          />
                        ) : null}
                        <span className="flex flex-col">
                          <span className="text-[18px] font-medium text-navy">
                            {stat.value}
                          </span>
                          <span className="text-[13px] text-body">
                            {stat.label}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-1 flex-col gap-4">
                  <h3 className="text-h5 font-medium text-navy">
                    {panel.title}
                  </h3>
                  <p className="text-[16px] leading-relaxed text-body">
                    {panel.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white-2 py-20">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            title="What We Build"
            subtitle="Solutions that help businesses grow and succeed — every one designed with performance, scalability, and user experience in mind."
            className="mx-auto max-w-[740px]"
          />

          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {builds.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-5 rounded-[24px] bg-white p-6 shadow-[0_0_17.9px_0_rgba(0,0,0,0.07)]"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="size-8"
                />
                <h3 className="text-[18px] font-semibold text-heading">
                  {item.title}
                </h3>
                <p className="text-[16px] text-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaPanel
        title="Your Next Digital Move Starts Here."
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
      />
    </>
  );
}
