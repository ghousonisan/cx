import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { asset } from "@/lib/assets";
import { serviceContent, serviceFaqs } from "@/lib/services-content";
import { services, type ServiceSlug } from "@/lib/site";
import { Container, PrimaryButton, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import { Faq } from "@/components/faq";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

function contentFor(slug: string) {
  if (!(slug in serviceContent)) return null;
  return serviceContent[slug as ServiceSlug];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const content = contentFor(slug);
  if (!content) return {};
  return { title: content.eyebrow, description: content.intro };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const content = contentFor(slug);
  if (!content) notFound();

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
          <div className="flex w-full max-w-[600px] flex-col gap-6">
            <span className="w-fit rounded-[60px] border border-navy bg-white/20 px-7 py-2 text-[12px] text-navy">
              {content.eyebrow}
            </span>
            <h1 className="text-[32px] leading-tight font-medium text-navy md:text-h1">
              {content.headline}{" "}
              <span className="text-gradient-brand">
                {content.headlineAccent}
              </span>
            </h1>
            <p className="text-[17px] text-body md:text-h6">{content.intro}</p>
            <PrimaryButton href="/contact" className="w-fit">
              Start a Project
            </PrimaryButton>
          </div>

          <div className="relative shrink-0">
            <Image
              src={content.hero.photo}
              alt=""
              width={329}
              height={299}
              className="h-[299px] w-[329px] rounded-[123px] object-cover"
            />
            <figure className="absolute -bottom-6 -left-6 flex max-w-[280px] items-start gap-3 rounded-[16px] bg-white p-4 shadow-[0_8px_28px_rgba(13,36,75,0.12)]">
              <Image
                src={asset.chat}
                alt=""
                width={20}
                height={20}
                className="mt-0.5 size-5 shrink-0"
              />
              <figcaption className="flex flex-col gap-1">
                <span className="text-[14px] font-medium text-heading">
                  {content.hero.quoteTitle}
                </span>
                <span className="text-[12px] text-body">
                  {content.hero.quoteBody}
                </span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-10">
          <SectionHeading
            title={content.impact.title}
            subtitle={content.impact.subtitle}
            className="max-w-[640px]"
          />
          <dl className="grid w-full grid-cols-2 gap-8 lg:flex lg:justify-center lg:gap-[60px]">
            {content.impact.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex w-full flex-col items-center gap-3 p-5 lg:w-[230px]"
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

      <section className="bg-white-2 py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title={content.workflow.title}
            subtitle={content.workflow.subtitle}
            className="max-w-[740px]"
          />
          <ol className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3">
            {content.workflow.steps.map((step) => (
              <li
                key={step.number}
                className="flex flex-col gap-4 rounded-[24px] bg-white p-6 shadow-[0_0_17.9px_0_rgba(0,0,0,0.07)]"
              >
                <span className="bg-linear-to-b from-blue to-cyan bg-clip-text text-[32px] font-medium text-transparent">
                  {step.number}
                </span>
                <h3 className="text-[22px] font-medium text-heading">
                  {step.title}
                </h3>
                <p className="text-[16px] text-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title="Our Tech Stack"
            subtitle={content.techStack.subtitle}
            className="max-w-[700px]"
          />
          <ul className="flex flex-wrap items-center justify-center gap-7">
            {content.techStack.logos.map((logo) => (
              <li
                key={logo.label}
                className="flex size-[64px] items-center justify-center rounded-[12px] border border-neutral-300 bg-white p-3"
              >
                <Image
                  src={logo.icon}
                  alt={logo.label}
                  width={36}
                  height={36}
                  className="size-9 object-contain"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white-2 py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title={content.benefits.title}
            subtitle={content.benefits.subtitle}
            className="max-w-[740px]"
          />
          <ul className="grid w-full gap-4 md:grid-cols-2">
            {content.benefits.items.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-3 rounded-[24px] bg-white p-6 shadow-[0_0_17.9px_0_rgba(0,0,0,0.07)]"
              >
                <span className="w-fit rounded-[24px] bg-ice px-4 py-1 text-[13px] text-navy">
                  {item.eyebrow}
                </span>
                <h3 className="text-h5 font-medium text-heading">
                  {item.title}
                </h3>
                <p className="text-[16px] text-body">{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container className="flex flex-col items-center gap-12">
          <SectionHeading
            title="Got Questions? We’re Here to Help"
            subtitle="Get the clarity you need about our CX services, solutions, and process."
            className="max-w-[700px]"
          />
          <Faq items={serviceFaqs} />
        </Container>
      </section>

      <CtaPanel title={content.cta.title} body={content.cta.body} />
    </>
  );
}
