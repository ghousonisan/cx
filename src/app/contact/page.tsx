import type { Metadata } from "next";
import Image from "next/image";

import { asset } from "@/lib/assets";
import { site } from "@/lib/site";
import { Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { CtaPanel } from "@/components/cta-panel";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Let’s work together to transform your vision into innovative digital experiences that make a lasting impact.",
};

const details = [
  {
    icon: asset.mail01,
    label: "Mail Us",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: asset.call02,
    label: "Call Us",
    value: site.phone,
    href: `tel:${site.phone.replace(/\s/g, "")}`,
  },
  {
    icon: asset.location01,
    label: "Address",
    value:
      "1st Floor, JC Tower, Karur Bypass Rd, Annamalai Nagar, Tiruchirappalli - 620018.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section
        className="mx-auto w-full max-w-[1440px] rounded-b-[72px] px-6 py-20 lg:px-25"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(255, 255, 255) 44.128%, rgb(248, 248, 248) 100%)",
        }}
      >
        <Container className="flex flex-col items-start justify-between gap-16 lg:flex-row lg:items-center">
          <div className="flex w-full max-w-[415px] flex-col gap-12">
            <div className="flex flex-col gap-3">
              <h1 className="text-[28px] font-medium text-navy md:text-h3">
                Let’s Build Something Great
              </h1>
              <p className="text-[17px] text-body md:text-h6">
                Let’s work together to transform your vision into innovative
                digital experiences that make a lasting impact.
              </p>
            </div>

            <ul className="flex flex-col gap-11">
              {details.map((detail) => (
                <li key={detail.label} className="flex items-center gap-6">
                  <span className="flex shrink-0 items-center rounded-[10px] border-4 border-[rgba(219,219,219,0.22)] bg-white p-2">
                    <Image
                      src={detail.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6"
                    />
                  </span>
                  <span className="flex flex-col gap-2">
                    <span className="text-[16px] text-heading">
                      {detail.label}
                    </span>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="text-[12px] text-body transition-colors hover:text-blue"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="text-[12px] text-body">
                        {detail.value}
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </Container>
      </section>

      <CtaPanel
        title="Wanna Schedule a Meet"
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
        action="Book a Call"
      />
    </>
  );
}
