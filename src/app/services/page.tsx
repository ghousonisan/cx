import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { asset } from "@/lib/assets";
import { serviceContent } from "@/lib/services-content";
import { services } from "@/lib/site";
import { Container, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth.",
};

export default function ServicesPage() {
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
                Our Services
              </span>
            }
            title={
              <>
                Everything you need to move{" "}
                <span className="text-gradient-brand">Business Forward</span>
              </>
            }
            subtitle="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
            className="mx-auto max-w-[760px] gap-5"
          />
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const content = serviceContent[service.slug];
              return (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex h-full flex-col gap-5 rounded-[24px] border border-neutral-300 p-6 transition-shadow hover:shadow-[0_8px_28px_rgba(13,36,75,0.1)]"
                  >
                    <Image
                      src={content.hero.photo}
                      alt=""
                      width={400}
                      height={220}
                      className="h-[180px] w-full rounded-[16px] object-cover"
                    />
                    <h2 className="text-h5 font-medium text-navy">
                      {service.title}
                    </h2>
                    <p className="text-[16px] text-body">
                      {service.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 text-[16px] text-blue">
                      Know More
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
              );
            })}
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
