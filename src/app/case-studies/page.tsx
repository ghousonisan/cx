import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { asset } from "@/lib/assets";
import { caseStudiesContent } from "@/lib/case-studies-content";
import { Container, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real experiences from clients who partnered with CipherMuteX to transform their digital presence, streamline their operations, and accelerate growth.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section
        className="mx-auto w-full max-w-[1440px] rounded-b-[72px] px-6 py-20 lg:px-25"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(255, 255, 255) 44.128%, rgb(248, 248, 248) 100%)",
        }}
      >
        <Container>
          <SectionHeading
            eyebrow={
              <span className="w-fit rounded-[60px] border border-navy bg-white/20 px-7 py-2 text-[12px] text-navy">
                Case Studies
              </span>
            }
            title={
              <>
                Client Stories,{" "}
                <span className="text-gradient-brand">Real Impact.</span>
              </>
            }
            subtitle="Real experiences from clients who partnered with CipherMuteX to transform their digital presence, streamline their operations, and accelerate growth."
            className="mx-auto max-w-[780px] gap-5"
          />
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2">
            {caseStudiesContent.map((study) => (
              <li key={study.slug}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="flex h-full flex-col gap-4 rounded-[24px] border border-neutral-300 p-7 transition-shadow hover:shadow-[0_8px_28px_rgba(13,36,75,0.1)]"
                >
                  <span className="w-fit rounded-[24px] bg-ice px-4 py-1 text-[13px] text-navy">
                    {study.meta.industry}
                  </span>
                  <h2 className="text-h5 font-medium text-navy">
                    {study.title}
                  </h2>
                  <p className="text-[16px] text-body">{study.intro}</p>
                  <dl className="mt-2 flex flex-wrap gap-6">
                    {study.impact.metrics.slice(0, 2).map((metric) => (
                      <div key={metric.label} className="flex flex-col">
                        <dt className="order-2 text-[13px] text-body">
                          {metric.label}
                        </dt>
                        <dd className="order-1 bg-linear-to-b from-blue to-cyan bg-clip-text text-[24px] font-medium text-transparent">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[16px] text-blue">
                    Read the case study
                    <Image
                      src={asset.arrowRight02}
                      alt=""
                      width={18}
                      height={18}
                      className="size-[18px]"
                    />
                  </span>
                </Link>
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
