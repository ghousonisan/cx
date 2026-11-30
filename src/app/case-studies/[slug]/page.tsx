import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import {
  caseStudiesContent,
  caseStudyBySlug,
  metaIcons,
} from "@/lib/case-studies-content";
import { Container, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return caseStudiesContent.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) return {};
  return { title: study.meta.client, description: study.intro };
}

function MetricGrid({
  metrics,
  size = "lg",
}: {
  metrics: { value: string; label: string }[];
  size?: "lg" | "md";
}) {
  return (
    <dl className="grid w-full grid-cols-2 gap-8 lg:grid-cols-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col items-center gap-3 text-center"
        >
          <dt className="sr-only">{metric.label}</dt>
          <dd className="flex flex-col items-center gap-3">
            <span
              className={`bg-linear-to-b from-blue to-cyan bg-clip-text font-medium text-transparent ${
                size === "lg" ? "text-[36px] md:text-[40px]" : "text-[32px]"
              }`}
            >
              {metric.value}
            </span>
            <span
              className={
                size === "lg"
                  ? "text-[17px] text-body md:text-h6"
                  : "text-[18px] text-body"
              }
            >
              {metric.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ShiftCard({
  item,
  tone,
}: {
  item: { icon: string; title: string; body: string };
  tone: "before" | "after";
}) {
  return (
    <li
      className={`flex items-start gap-3 rounded-[16px] border p-4 ${
        tone === "before"
          ? "border-grey-1 bg-white-2"
          : "border-neutral-300 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.05)]"
      }`}
    >
      <Image
        src={item.icon}
        alt=""
        width={20}
        height={20}
        className="mt-0.5 size-5 shrink-0"
      />
      <span className="flex flex-col gap-1">
        <span className="text-[14px] font-medium text-heading">
          {item.title}
        </span>
        <span className="text-[13px] text-body">{item.body}</span>
      </span>
    </li>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const study = caseStudyBySlug(slug);
  if (!study) notFound();

  const meta = [
    { icon: metaIcons.client, label: "Client", value: study.meta.client },
    { icon: metaIcons.industry, label: "Industry", value: study.meta.industry },
    { icon: metaIcons.services, label: "Services", value: study.meta.services },
  ];

  return (
    <>
      <section
        className="mx-auto w-full max-w-[1440px] rounded-b-[72px] px-6 py-20 lg:px-25"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(255, 255, 255) 44.128%, rgb(248, 248, 248) 100%)",
        }}
      >
        <Container className="flex flex-col gap-12">
          <div className="flex max-w-[860px] flex-col gap-4">
            <h1 className="text-[30px] leading-tight font-medium text-navy md:text-h3">
              {study.title}
            </h1>
            <p className="text-[17px] text-body md:text-h6">{study.intro}</p>
          </div>

          <dl className="flex flex-wrap gap-10">
            {meta.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <Image
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="mt-1 size-5 shrink-0"
                />
                <div className="flex flex-col gap-1">
                  <dt className="text-[16px] text-heading">{item.label}</dt>
                  <dd className="text-[12px] text-body">{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title={study.impact.title}
            subtitle={study.impact.subtitle}
            className="max-w-[740px]"
          />
          <MetricGrid metrics={study.impact.metrics} />
        </Container>
      </section>

      <section className="bg-white-2 py-20">
        <Container className="flex max-w-[900px] flex-col gap-6">
          <h2 className="text-[28px] font-medium text-heading md:text-h3">
            {study.about.title}
          </h2>
          {study.about.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-[17px] leading-relaxed text-body"
            >
              {paragraph}
            </p>
          ))}
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title={study.challenges.title}
            subtitle={study.challenges.subtitle}
            className="max-w-[740px]"
          />
          <ol className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
            {study.challenges.items.map((item) => (
              <li
                key={item.number}
                className="flex flex-col gap-3 rounded-[24px] border border-neutral-300 p-6"
              >
                <h3 className="text-h6 font-medium text-navy">
                  {item.number}. {item.title}
                </h3>
                <p className="text-[16px] text-body">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white-2 py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title={study.shift.title}
            subtitle={study.shift.subtitle}
            className="max-w-[860px]"
          />
          <div className="grid w-full gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h3 className="text-[16px] font-semibold tracking-wide text-body uppercase">
                Before
              </h3>
              <ul className="flex flex-col gap-3">
                {study.shift.before.map((item) => (
                  <ShiftCard key={item.title} item={item} tone="before" />
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="text-[16px] font-semibold tracking-wide text-navy uppercase">
                After
              </h3>
              <ul className="flex flex-col gap-3">
                {study.shift.after.map((item) => (
                  <ShiftCard key={item.title} item={item} tone="after" />
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title={study.approach.title}
            subtitle={study.approach.subtitle}
            className="max-w-[860px]"
          />
          <ol className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
            {study.approach.steps.map((step) => (
              <li
                key={step.number}
                className="flex flex-col gap-3 rounded-[24px] bg-white p-6 shadow-[0_0_17.9px_0_rgba(0,0,0,0.07)]"
              >
                <span className="flex size-9 items-center justify-center rounded-full bg-linear-to-r from-navy to-royal text-[15px] font-medium text-white">
                  {step.number}
                </span>
                <h3 className="text-[16px] font-medium text-heading">
                  {step.title}
                </h3>
                <p className="text-[13px] text-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white-2 py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title={study.outcomes.title}
            subtitle={study.outcomes.subtitle}
            className="max-w-[860px]"
          />
          <MetricGrid metrics={study.outcomes.metrics} size="md" />
        </Container>
      </section>

      <CtaPanel title={study.cta.title} body={study.cta.body} />
    </>
  );
}
