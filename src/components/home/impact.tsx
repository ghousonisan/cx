import Image from "next/image";

import { asset } from "@/lib/assets";
import { Container, DarkButton, SectionHeading } from "@/components/ui";

const metrics = [
  { value: "15+", label: "Projects Delivered" },
  { value: "20+", label: "Satisfied Clients" },
  { value: "10+", label: "Industries Served" },
  { value: "95%", label: "Project Success Rate" },
];

export function Impact() {
  return (
    <section className="py-16" data-node-id="205:915">
      <Container className="flex flex-col items-center gap-10">
        <SectionHeading
          title="Our Impact So Far"
          subtitle="A few numbers that reflect the work, partnerships, and impact we've built together."
          className="max-w-[490px]"
        />

        <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-8 lg:flex lg:justify-center lg:gap-[60px]">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="flex w-full flex-col items-center gap-3 rounded-[20px] p-5 lg:w-[230px]"
            >
              <dt className="sr-only">{metric.label}</dt>
              <dd className="flex flex-col items-center gap-3">
                <span className="bg-linear-to-b from-blue to-cyan bg-clip-text text-[32px] font-medium text-transparent">
                  {metric.value}
                </span>
                <span className="text-center text-[17px] text-body md:text-h6">
                  {metric.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

const reasons = [
  {
    title: "Clear & Structured Project Roadmap",
    body: "Every project starts with a clear plan. We make sure that you stay informed from the first step to final delivery.",
    corners: "rounded-[32px] rounded-br-none",
  },
  {
    title: "User Centered Business Solutions",
    body: "We design around your users and their needs. Every experience is made simple, intuitive, clear and engaging.",
    corners: "rounded-[32px] rounded-bl-none",
  },
  {
    title: "Performance Focussed Solutions",
    body: "We build for performance and real results. Every solution is optimized to create lasting business value.",
    corners: "rounded-[32px] rounded-tr-none",
  },
  {
    title: "Flexible Customer Engagement",
    body: "High-quality technology made accessible to startups and growing businesses, not just enterprises with big budgets.",
    corners: "rounded-[32px] rounded-tl-none",
  },
];

export function WhyChooseUs() {
  return (
    <section
      className="py-13"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgb(255, 255, 255) 44.128%, rgb(248, 248, 248) 100%)",
      }}
      data-node-id="1123:8929"
    >
      <Container className="flex flex-col items-center gap-15">
        <SectionHeading
          title="Why Choose Us for your Business"
          subtitle="We build tailored digital experiences that solve problems and drive growth."
          className="max-w-[736px] gap-[22px]"
        >
          <DarkButton href="/about">Know More</DarkButton>
        </SectionHeading>

        <ul className="grid w-full max-w-[858px] gap-4 md:grid-cols-2">
          {reasons.map((reason) => (
            <li
              key={reason.title}
              className={`flex gap-6 overflow-hidden bg-white p-6 shadow-[0_0_17.9px_0_rgba(0,0,0,0.07)] ${reason.corners}`}
            >
              <div className="flex flex-col gap-6">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[9.455px] bg-linear-to-r from-navy to-royal">
                  <Image
                    src={asset.checkmarkBadge01}
                    alt=""
                    width={40}
                    height={40}
                    className="size-10"
                  />
                </span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[18px] font-semibold text-heading">
                    {reason.title}
                  </h3>
                  <p className="text-[16px] text-body">{reason.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
