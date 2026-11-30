import Image from "next/image";
import Link from "next/link";

import { asset } from "@/lib/assets";
import { footerNav, site, socials } from "@/lib/site";
import { BrandLockup } from "@/components/brand";

const socialIcon = {
  linkedin: asset.linkedin,
  instagram: asset.instagram,
  facebook: asset.facebook,
} as const;

function FooterLinkList({
  heading,
  links,
}: {
  heading: string;
  links: readonly { label: string; href: string; badge?: string }[];
}) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-h6 font-medium text-navy">{heading}</h3>
      <ul className="flex flex-col gap-4">
        {links.map((link) => (
          <li key={link.href} className="flex items-center gap-2">
            <Link
              href={link.href}
              className="text-[16px] text-heading transition-colors hover:text-blue"
            >
              {link.label}
            </Link>
            {link.badge ? (
              <span className="rounded-[3px] bg-linear-to-l from-blue to-cyan px-1.5 py-0.5 text-[8px] text-white">
                {link.badge}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-10 rounded-t-[52px] bg-white-2 px-6 pt-16 pb-10 lg:px-18">
      <div className="mx-auto flex w-full max-w-[1296px] flex-col gap-14">
        {/* Brand row */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex max-w-[430px] flex-col gap-5">
            <BrandLockup variant="footer" />
            <p className="text-[18px] leading-[1.4] text-body">{site.blurb}</p>
          </div>
          <p className="max-w-[489px] text-[20px] leading-[1.08] font-medium tracking-[-0.24px] text-navy lg:text-h5">
            {site.footerStatement}
          </p>
        </div>

        {/* Navigation directory */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-6">
              <h3 className="text-h6 leading-[1.12] font-semibold text-navy">
                Get in Touch with Us
              </h3>
              <div className="flex flex-col gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="text-[16px] text-heading transition-colors hover:text-blue"
                >
                  {site.email}
                </a>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className="text-[16px] text-body transition-colors hover:text-blue"
                >
                  {site.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-h6 font-medium text-navy">Follow us On</h3>
              <ul className="flex gap-2">
                {socials.map((social) => (
                  <li key={social.icon}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                      className="flex size-[34px] items-center justify-center rounded-full border border-[#31506d] transition-colors hover:border-blue"
                    >
                      <Image
                        src={socialIcon[social.icon]}
                        alt=""
                        width={14}
                        height={14}
                        className="size-3.5"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <FooterLinkList heading="Company" links={footerNav.company} />
          <FooterLinkList heading="Case Studies" links={footerNav.caseStudies} />
          <FooterLinkList heading="Services" links={footerNav.services} />
        </div>

        {/* Legal row */}
        <div className="flex flex-col items-start justify-between gap-4 text-[16px] text-body md:flex-row md:items-center">
          <ul className="flex flex-wrap gap-6">
            {footerNav.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-blue"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p>{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
