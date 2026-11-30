import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { asset } from "@/lib/assets";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/** Page gutter + max width used by every section of the design (1240 / 1440). */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("mx-auto w-full max-w-[1240px] px-6 lg:px-0", className)}>
      {children}
    </div>
  );
}

/** Figma: "Primary CTA Button" — solid blue, arrow suffix. */
export function PrimaryButton({
  children,
  href = "/contact",
  withArrow = true,
  className,
  ...rest
}: {
  children: ReactNode;
  href?: string;
  withArrow?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-1 rounded-[12px] bg-blue px-6 py-3",
        "text-[16px] text-white transition-opacity hover:opacity-90",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
        className,
      )}
      {...rest}
    >
      {children}
      {withArrow ? (
        <Image
          src={asset.arrowRight02}
          alt=""
          width={20}
          height={20}
          className="size-5"
        />
      ) : null}
    </Link>
  );
}

/** Figma: "Primary CTA Button" dark variant — charcoal gradient. */
export function DarkButton({
  children,
  href = "/contact",
  withArrow = false,
  className,
}: {
  children: ReactNode;
  href?: string;
  withArrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-1 rounded-[12px]",
        "bg-linear-to-r from-[#353535] to-[#535353] px-6 py-3",
        "text-[16px] text-white transition-opacity hover:opacity-90",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy",
        className,
      )}
    >
      {children}
      {withArrow ? (
        <Image
          src={asset.arrowRight02}
          alt=""
          width={20}
          height={20}
          className="size-5"
        />
      ) : null}
    </Link>
  );
}

/** Figma: "Secondary CTA Button" — outlined, call icon. */
export function SecondaryButton({
  children,
  href = "/contact",
  className,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-1 rounded-[12px] border border-grey-1 px-4 py-3",
        "text-[16px] font-medium text-body transition-colors hover:border-blue hover:text-navy",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
        className,
      )}
    >
      {children}
      <Image
        src={asset.call02}
        alt=""
        width={20}
        height={20}
        className="size-5"
      />
    </Link>
  );
}

/** Small pill above a section heading ("Tech Stack", "AI Stack", …). */
export function EyebrowPill({
  children,
  tone = "ice",
}: {
  children: ReactNode;
  tone?: "ice" | "white";
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center justify-center rounded-[24px] px-6 py-1 text-[12px]",
        tone === "ice" ? "bg-ice text-navy" : "bg-white text-orange",
      )}
    >
      {children}
    </span>
  );
}

/** Centred section heading + sub-heading pair. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "default",
  className,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "default" | "invert";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx(
        "flex flex-col items-center gap-4 text-center",
        className,
      )}
    >
      {eyebrow}
      <h2
        className={cx(
          "text-[28px] font-medium md:text-h3",
          tone === "invert" ? "text-white" : "text-heading",
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cx(
            "max-w-[740px] text-[17px] md:text-h6",
            tone === "invert" ? "text-white-2" : "text-body",
          )}
        >
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}
