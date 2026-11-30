import Image from "next/image";
import Link from "next/link";

import { asset } from "@/lib/assets";
import { site } from "@/lib/site";
import { cx } from "@/components/ui";

/**
 * The CipherMuteX lockup. The header and the footer draw the same mark from
 * two different exported layer sets, so each keeps its own source SVGs.
 */
export function BrandLockup({
  variant = "header",
  className,
}: {
  variant?: "header" | "footer";
  className?: string;
}) {
  const isFooter = variant === "footer";

  return (
    <Link
      href="/"
      className={cx("flex items-center gap-2.5", className)}
      aria-label={`${site.name} — home`}
    >
      {isFooter ? (
        <span className="relative block h-9 w-[66px] shrink-0">
          <Image
            src={asset.symbolLeft}
            alt=""
            width={32}
            height={30}
            className="absolute top-0.5 left-0 h-[29.32px] w-[32.32px]"
          />
          <Image
            src={asset.symbolRight}
            alt=""
            width={33}
            height={30}
            className="absolute top-0.5 left-[33px] h-[29.32px] w-[32.73px]"
          />
        </span>
      ) : (
        <span className="relative block h-[24.25px] w-[54.5px] shrink-0">
          <Image
            src={asset.group34}
            alt=""
            width={27}
            height={25}
            className="absolute top-0 left-0 h-[24.21px] w-[26.69px]"
          />
          <Image
            src={asset.group37}
            alt=""
            width={27}
            height={25}
            className="absolute top-0 left-[27.52px] h-[24.25px] w-[27px]"
          />
        </span>
      )}

      <span className="flex flex-col">
        <span
          className={cx(
            "font-oxanium font-semibold",
            isFooter ? "text-[18px] text-navy" : "text-[13.86px] text-navy-deep",
          )}
        >
          {site.name}
        </span>
        <span
          className={cx(
            "text-sky",
            isFooter
              ? "text-[8px] tracking-[0.16px]"
              : "font-poppins text-[5.45px] tracking-[0.109px]",
          )}
        >
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
