import type { Metadata } from "next";
import Image from "next/image";

import { asset } from "@/lib/assets";
import {
  Container,
  PrimaryButton,
  SecondaryButton,
  SectionHeading,
} from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";

export const metadata: Metadata = {
  title: "Our Work Flow",
  description:
    "A seamless journey from idea to execution, powered by human-centered thinking, creative excellence, and a commitment to lasting digital impact.",
};

/** The six orbit chips in the hero illustration, at their Figma positions. */
const orbit = [
  { icon: asset.squareChartGantt, label: "Plan", left: 50.89, top: 0, size: 64 },
  { icon: asset.search01, label: "Research", left: 235.89, top: 0.3, size: 64 },
  { icon: asset.paintBoard, label: "Design", left: 50.9, top: 123.74, size: 58.47 },
  { icon: asset.codeXml, label: "Code", left: 236.81, top: 123.74, size: 58.47 },
  { icon: asset.startUp01, label: "Launch", left: 51.19, top: 257.39, size: 58.47 },
  { icon: asset.shieldCheck, label: "Test", left: 235.89, top: 257.39, size: 58.47 },
];

type Phase = {
  number: string;
  title: string;
  lead: string;
  body: string;
  icon: string;
  tint: string;
  features: { icon: string; label: string }[];
};

const phases: Phase[] = [
  {
    number: "01",
    title: "Discovery",
    lead: "Understanding your business goals and requirements.",
    body: "This is where every assumption gets tested before anything gets built. We sit down with your team to understand the business behind the brief — not just what you want built, but why, who it’s for, and what success looks like six months after launch.",
    icon: asset.search01,
    tint: "rgba(0, 111, 247, 0.54)",
    features: [
      { icon: asset.userSearch02, label: "Research" },
      { icon: asset.progress04, label: "Competitor Analysis" },
      { icon: asset.identityCard, label: "User Persona" },
      { icon: asset.waypoints, label: "User Journey" },
    ],
  },
  {
    number: "02",
    title: "Planning",
    lead: "Creating a strategic roadmap for project success.",
    body: "Discovery tells us what matters; Planning turns that into a sequence of decisions. This is the phase where scope gets real — what’s in v1, what’s a fast-follow, and what the critical path looks like.",
    icon: asset.squareChartGantt,
    tint: "rgba(22, 179, 232, 0.5)",
    features: [
      { icon: asset.calendar03, label: "Project Planning" },
      { icon: asset.codeXml, label: "Development" },
      { icon: asset.quiz03, label: "Testing" },
      { icon: asset.startUp01, label: "Launch and Support" },
    ],
  },
  {
    number: "03",
    title: "Design",
    lead: "Creating a strategic roadmap for project success.",
    body: "Design translates the strategy into something people actually experience. This runs from rough structure to pixel-perfect detail, with your input built into the process rather than saved for one big reveal.",
    icon: asset.paintBoard,
    tint: "rgba(233, 119, 53, 0.45)",
    features: [
      { icon: asset.flowchart02, label: "Initial Design" },
      { icon: asset.layoutTemplate, label: "Modular Architecture" },
      { icon: asset.figma, label: "Seamless Integration" },
      { icon: asset.quiz03, label: "Secure Systems" },
    ],
  },
  {
    number: "04",
    title: "Development",
    lead: "Creating a strategic roadmap for project success.",
    body: "This is where design becomes a working product. We build with the next two years in mind, not just launch day — code that can scale, integrate, and be maintained without a rewrite.",
    icon: asset.codeXml,
    tint: "rgba(29, 211, 153, 0.45)",
    features: [
      { icon: asset.layers01, label: "Scalable Code" },
      { icon: asset.flowConnection, label: "Modular Architecture" },
      { icon: asset.api, label: "Seamless Integration" },
      { icon: asset.encrypt, label: "Secure Systems" },
    ],
  },
  {
    number: "05",
    title: "Testing",
    lead: "Creating a strategic roadmap for project success.",
    body: "Nothing ships on faith. This phase exists to catch what the first four phases couldn’t — the edge cases, the slow queries, the broken flow on an older Android device.",
    icon: asset.shieldCheck,
    tint: "rgba(125, 42, 231, 0.4)",
    features: [
      { icon: asset.cursorDisabled01, label: "Misclick Rate" },
      { icon: asset.usersRound, label: "Total Testers" },
      { icon: asset.clock05, label: "Average Duration" },
      { icon: asset.bounceRight, label: "Average Bounce" },
    ],
  },
  {
    number: "06",
    title: "Launch & Support",
    lead: "Creating a strategic roadmap for project success.",
    body: "Launch is a milestone, not a finish line. This phase covers getting the product live safely and making sure your team isn’t left holding something they don’t know how to run.",
    icon: asset.startUp01,
    tint: "rgba(255, 188, 100, 0.5)",
    features: [
      { icon: asset.quiz03, label: "Quality Checks" },
      { icon: asset.cloudUpload, label: "Product Launch" },
      { icon: asset.chartUp, label: "Monitor Performance" },
      { icon: asset.headset, label: "Ongoing Support" },
    ],
  },
];

function PhaseVisual({ phase }: { phase: Phase }) {
  return (
    <div
      className="flex w-full max-w-[412px] shrink-0 items-center justify-center overflow-hidden rounded-[28px] p-8"
      style={{
        backgroundImage: `linear-gradient(-43deg, ${phase.tint} 13.55%, rgba(22, 179, 232, 0) 98.5%)`,
      }}
    >
      <div className="w-full rounded-[24px] border-6 border-[rgba(227,226,226,0.14)] bg-white p-7 shadow-[0_2.415px_12.075px_0_rgba(0,0,0,0.05)]">
        <div className="mb-6 flex justify-center">
          <span className="flex items-center justify-center rounded-[8px] bg-linear-to-b from-orange to-[#ffbc64] p-2">
            <Image
              src={phase.icon}
              alt=""
              width={20}
              height={20}
              className="size-5"
            />
          </span>
        </div>
        <ul className="flex flex-col gap-3">
          {phase.features.map((feature) => (
            <li
              key={feature.label}
              className="flex items-center gap-3 rounded-[12px] border border-neutral-300 px-3 py-2.5"
            >
              <Image
                src={feature.icon}
                alt=""
                width={20}
                height={20}
                className="size-5 shrink-0"
              />
              <span className="text-[14px] text-heading">{feature.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function WorkFlowPage() {
  return (
    <>
      <section
        className="mx-auto w-full max-w-[1440px] rounded-b-[72px] px-6 py-20 lg:px-25 lg:py-30"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(255, 255, 255) 44.128%, rgb(248, 248, 248) 100%)",
        }}
      >
        <Container className="flex flex-col items-start justify-between gap-16 lg:flex-row lg:items-center">
          <div className="flex w-full max-w-[555px] flex-col gap-6">
            <span className="w-fit rounded-[60px] border border-navy bg-white/20 px-7 py-2 text-[12px] text-navy">
              Our Work Flow
            </span>
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <h1 className="text-[32px] leading-tight font-medium text-navy md:text-h1">
                  From First Thought to{" "}
                  <span className="text-gradient-brand">Lasting Impact</span>
                </h1>
                <p className="text-[17px] text-body md:text-h6">
                  A seamless journey from idea to execution, powered by
                  human-centered thinking, creative excellence, and a commitment
                  to lasting digital impact.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-[18px]">
                <PrimaryButton href="/contact">Start a Project</PrimaryButton>
                <SecondaryButton href="/contact">
                  Get Free Consultation
                </SecondaryButton>
              </div>
            </div>
          </div>

          {/* Orbit illustration — fixed 349 × 317 stage from the design. */}
          <div className="w-full overflow-hidden lg:w-auto">
            <div className="mx-auto h-[317px] w-[349px] origin-top scale-90 sm:scale-100">
              <div className="relative size-full">
                <Image
                  src={asset.line32}
                  alt=""
                  width={346}
                  height={260}
                  className="absolute top-[28.87px] left-0 h-[259.75px] w-[346px] rotate-[90.29deg]"
                />
                {orbit.map((chip) => (
                  <span
                    key={chip.label}
                    className="absolute flex items-center justify-center rounded-[15px] border-[3.3px] border-[rgba(222,222,222,0.2)] bg-white"
                    style={{
                      left: chip.left,
                      top: chip.top,
                      width: chip.size,
                      height: chip.size,
                    }}
                  >
                    <Image
                      src={chip.icon}
                      alt={chip.label}
                      width={28}
                      height={28}
                      className="size-7"
                    />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container className="flex flex-col items-center gap-24">
          <SectionHeading
            title="Our Workflow, Your Success"
            subtitle="From discovery to launch and beyond, we turn ideas into digital experiences."
            className="max-w-[596px]"
          />

          <ol className="flex w-full max-w-[1042px] flex-col gap-24">
            {phases.map((phase, index) => (
              <li
                key={phase.number}
                className={`flex flex-col items-center gap-12 lg:gap-[133px] ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                <PhaseVisual phase={phase} />

                <div className="flex flex-1 flex-col gap-5">
                  <div className="flex items-center gap-4">
                    <Image
                      src={phase.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="size-8"
                    />
                    <div className="flex flex-col">
                      <h3 className="text-h5 font-medium text-navy">
                        {phase.number}. {phase.title}
                      </h3>
                      <p className="text-[16px] text-body">{phase.lead}</p>
                    </div>
                  </div>
                  <p className="text-[16px] leading-relaxed text-body">
                    {phase.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaPanel
        title="Your Next Digital Move Starts Here."
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
      />
    </>
  );
}
