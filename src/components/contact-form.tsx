"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import { cx } from "@/components/ui";

const fieldClass =
  "w-full rounded-[12px] border border-grey-1 bg-white px-4 py-3 text-[12px] text-heading " +
  "placeholder:text-[#a0a0a0] focus:border-blue focus:outline-none";

function Field({
  label,
  children,
  htmlFor,
}: {
  label: string;
  children: React.ReactNode;
  htmlFor: string;
}) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={htmlFor} className="px-4 text-[12px] text-heading">
        {label}
      </label>
      {children}
    </div>
  );
}

/**
 * Figma "Lets Have the Discussion" card, plus the "contact form submitted"
 * confirmation frame shown in its place once the enquiry goes through.
 */
export function ContactForm() {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  if (submitted) {
    return (
      <div className="flex w-full max-w-[414px] flex-col items-center gap-4 rounded-[24px] border-7 border-[#ececec] bg-white px-5 py-10 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-ice">
          <Image
            src={asset.checkmarkBadge01}
            alt=""
            width={32}
            height={32}
            className="size-8"
          />
        </span>
        <h2 className="text-h6 font-medium text-navy">Enquiry received</h2>
        <p className="text-[14px] text-body">
          Thanks for reaching out. A member of the CX team will get back to you
          shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-[14px] text-blue underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      className="flex w-full max-w-[414px] flex-col items-center gap-3 rounded-[24px] border-7 border-[#ececec] bg-white px-5 py-6"
      onSubmit={(event) => {
        event.preventDefault();
        setPending(true);
        // No backend is specified in the design; the form resolves locally.
        window.setTimeout(() => {
          setPending(false);
          setSubmitted(true);
        }, 400);
      }}
    >
      <p className="w-full text-center text-[16px] text-heading">
        Lets Have the <span className="text-sky">Discussion</span>
      </p>

      <div className="flex w-full flex-col gap-3">
        <Field label="Your Name" htmlFor={`${id}-name`}>
          <input
            id={`${id}-name`}
            name="name"
            required
            autoComplete="name"
            placeholder="Name"
            className={fieldClass}
          />
        </Field>

        <Field label="Business Name" htmlFor={`${id}-business`}>
          <input
            id={`${id}-business`}
            name="business"
            autoComplete="organization"
            placeholder="Business"
            className={fieldClass}
          />
        </Field>

        <Field label="Work Email Address" htmlFor={`${id}-email`}>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email Address"
            className={fieldClass}
          />
        </Field>

        <Field label="Mobile Number" htmlFor={`${id}-phone`}>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 - "
            className={fieldClass}
          />
        </Field>

        <Field label="Service Looking for" htmlFor={`${id}-service`}>
          <div className="relative w-full">
            <select
              id={`${id}-service`}
              name="service"
              defaultValue=""
              className={cx(fieldClass, "appearance-none pr-10")}
            >
              <option value="" disabled>
                Select Service
              </option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
            </select>
            <Image
              src={asset.arrowUp01}
              alt=""
              width={16}
              height={16}
              className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 rotate-180"
            />
          </div>
        </Field>
      </div>

      <div className="flex w-full flex-col gap-1 text-[10px] text-[#8e8e8e]">
        <p>“I agree to be contacted by the CX team regarding my inquiry.”</p>
        <p>
          Visit our{" "}
          <Link href="/privacy-policy" className="underline">
            Privacy Policy
          </Link>{" "}
          to understand how we manage the information you provide.
        </p>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-1 rounded-[12px] bg-blue px-6 py-3 text-[16px] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Submit Enquiry"}
        <Image
          src={asset.arrowRight02}
          alt=""
          width={20}
          height={20}
          className="size-5"
        />
      </button>
    </form>
  );
}
