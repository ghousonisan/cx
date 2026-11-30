"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { asset } from "@/lib/assets";
import { primaryNav, site } from "@/lib/site";
import { BrandLockup } from "@/components/brand";
import { PrimaryButton, cx } from "@/components/ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  // Close the mobile menu and any dropdown when the route changes. Resetting
  // during render keeps this out of an effect, so there is no extra pass.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setOpenMenu(null);
  }

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement strip — Figma "Header tab" top row. */}
      <div className="relative flex items-center justify-center overflow-hidden px-4 py-2.5">
        <Image
          src={asset.frame673}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <p className="relative text-center text-[14px] text-white md:text-[16px]">
          {site.announcement.lead}
          <Link href={site.announcement.href} className="underline">
            {site.announcement.link}
          </Link>
        </p>
      </div>

      <div className="w-full bg-white shadow-[0_1px_0_0_rgba(0,0,0,0.04)]">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-4 lg:px-0">
          <BrandLockup />

          <nav aria-label="Primary" className="hidden items-center gap-3 lg:flex">
            {primaryNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const children = "children" in item ? item.children : undefined;

              if (!children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "flex flex-col items-center justify-center px-4 py-1 text-[12px] font-medium transition-colors",
                      active ? "text-navy" : "text-body hover:text-navy",
                    )}
                  >
                    {item.label}
                    <span
                      className={cx(
                        "mt-0.5 block h-px w-[21px] rounded-full bg-blue transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                );
              }

              const expanded = openMenu === item.href;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.href)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(expanded ? null : item.href)}
                    className={cx(
                      "flex items-center gap-1 px-4 py-1 text-[12px] font-medium transition-colors",
                      active ? "text-navy" : "text-body hover:text-navy",
                    )}
                  >
                    {item.label}
                    <Image
                      src={asset.arrowDown01}
                      alt=""
                      width={16}
                      height={16}
                      className={cx(
                        "size-4 transition-transform",
                        expanded && "rotate-180",
                      )}
                    />
                  </button>

                  {expanded ? (
                    <div className="absolute top-full left-1/2 z-50 w-[272px] -translate-x-1/2 pt-3">
                      <ul className="rounded-[16px] border border-neutral-300 bg-white p-2 shadow-[0_8px_28px_rgba(13,36,75,0.12)]">
                        {children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-[10px] px-3 py-2 text-[14px] text-body transition-colors hover:bg-ice hover:text-navy"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <PrimaryButton href="/contact" className="text-[14px]">
              Contact Us
            </PrimaryButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-[10px] border border-grey-1 lg:hidden"
          >
            <span
              className={cx(
                "block h-0.5 w-5 bg-navy transition-transform",
                open && "translate-y-2 rotate-45",
              )}
            />
            <span
              className={cx(
                "block h-0.5 w-5 bg-navy transition-opacity",
                open && "opacity-0",
              )}
            />
            <span
              className={cx(
                "block h-0.5 w-5 bg-navy transition-transform",
                open && "-translate-y-2 -rotate-45",
              )}
            />
          </button>
        </div>

        {open ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-t border-grey-1 bg-white px-6 pb-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1 pt-3">
              {primaryNav.map((item) => {
                const children = "children" in item ? item.children : undefined;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block py-2 text-[16px] font-medium text-navy"
                    >
                      {item.label}
                    </Link>
                    {children ? (
                      <ul className="mb-2 flex flex-col gap-1 border-l border-grey-1 pl-4">
                        {children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block py-1.5 text-[14px] text-body"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <PrimaryButton href="/contact" className="mt-3 w-full">
              Contact Us
            </PrimaryButton>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
