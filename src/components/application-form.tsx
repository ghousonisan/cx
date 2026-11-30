"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

import { asset } from "@/lib/assets";

const fieldClass =
  "w-full rounded-[12px] border border-grey-1 bg-white px-4 py-3 text-[12px] text-heading " +
  "placeholder:text-[#a0a0a0] focus:border-blue focus:outline-none";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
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

/** Figma "Careers development" application card and its submitted state. */
export function ApplicationForm({ role }: { role: string }) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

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
        <h2 className="text-h6 font-medium text-navy">Application received</h2>
        <p className="text-[14px] text-body">
          Thanks for applying for {role}. Our team will review your application
          and get back to you.
        </p>
      </div>
    );
  }

  return (
    <form
      className="flex w-full max-w-[414px] flex-col gap-3 rounded-[24px] border-7 border-[#ececec] bg-white px-5 py-6"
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
      <p className="text-center text-[16px] text-heading">
        Apply for <span className="text-sky">{role}</span>
      </p>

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

      <Field label="Email Address" htmlFor={`${id}-email`}>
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

      <Field label="Portfolio Website Link" htmlFor={`${id}-portfolio`}>
        <input
          id={`${id}-portfolio`}
          name="portfolio"
          type="url"
          placeholder="Portfolio Link"
          className={fieldClass}
        />
      </Field>

      <Field label="Upload Your Resume" htmlFor={`${id}-resume`}>
        <label
          htmlFor={`${id}-resume`}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[12px] border border-grey-1 bg-white px-4 py-3 text-[12px] text-[#a0a0a0]"
        >
          <span className={fileName ? "text-heading" : undefined}>
            {fileName ?? "Upload Your Resume"}
          </span>
          <Image
            src={asset.upload01}
            alt=""
            width={16}
            height={16}
            className="size-4 shrink-0"
          />
          <input
            id={`${id}-resume`}
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={(event) =>
              setFileName(event.target.files?.[0]?.name ?? null)
            }
          />
        </label>
      </Field>

      <p className="text-[10px] text-[#8e8e8e]">
        “I agree to be contacted by the CX team regarding my inquiry.” See our{" "}
        <Link href="/privacy-policy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-1 rounded-[12px] bg-blue px-6 py-3 text-[16px] text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Sending…" : "Submit Form"}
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
