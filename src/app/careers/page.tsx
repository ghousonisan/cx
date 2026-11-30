import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { asset } from "@/lib/assets";
import { jobCategories } from "@/lib/careers-content";
import { Container, PrimaryButton } from "@/components/ui";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Find a role that fits your skills and take the next step in your career at CipherMuteX.",
};

export default function CareersPage() {
  return (
    <>
      <section
        className="mx-auto w-full max-w-[1440px] rounded-b-[72px] px-6 py-20 lg:px-25"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(255, 255, 255) 44.128%, rgb(248, 248, 248) 100%)",
        }}
      >
        <Container className="flex flex-col items-center gap-6 text-center">
          <h1 className="max-w-[760px] text-[32px] leading-tight font-medium text-navy md:text-h1">
            Ready to Build{" "}
            <span className="text-gradient-brand">Something Great?</span>
          </h1>
          <p className="max-w-[640px] text-[17px] text-body md:text-h6">
            Find a role that fits your skills and take the next step in your
            career.
          </p>
          <PrimaryButton href="#open-positions" withArrow={false}>
            See Open Positions
          </PrimaryButton>
        </Container>
      </section>

      <section id="open-positions" className="scroll-mt-32 py-20">
        <Container className="flex flex-col gap-16">
          {jobCategories.map((category) => (
            <div key={category.slug} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="text-[28px] font-medium text-navy md:text-[32px]">
                    {category.name}
                  </h2>
                  <span className="text-[17px] text-body md:text-h6">
                    ( {category.jobs.length} Job
                    {category.jobs.length === 1 ? "" : "s"} )
                  </span>
                </div>
                <p className="text-[16px] text-body">{category.blurb}</p>
              </div>

              <ul className="flex flex-col gap-3">
                {category.jobs.map((job) => (
                  <li
                    key={job.slug}
                    className="flex flex-col gap-4 rounded-[20px] border border-neutral-300 p-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-col gap-1">
                      <h3 className="text-[18px] font-medium text-heading">
                        {job.title}
                      </h3>
                      <p className="text-[16px] text-body">{job.type}</p>
                    </div>
                    <Link
                      href={`/careers/${category.slug}/${job.slug}`}
                      className="inline-flex w-fit items-center gap-1 rounded-[12px] bg-blue px-6 py-3 text-[16px] text-white transition-opacity hover:opacity-90"
                    >
                      Apply Now
                      <Image
                        src={asset.arrowRight02}
                        alt=""
                        width={20}
                        height={20}
                        className="size-5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
