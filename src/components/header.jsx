import { cx } from "@/lib/cx";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { asset } from "@/lib/assets";
import { primaryNav, site } from "@/lib/site";
import { BrandLockup } from "./brand";
import { PrimaryButton } from "./ui";
import styles from "./header.module.css";

// Exposed as --header-h so sections below can size themselves to exactly
// fill the rest of the viewport; the header's own height shifts with the
// announcement banner's text wrapping, so this can't be a fixed constant.
function useHeaderHeightVar(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const setVar = () =>
      document.documentElement.style.setProperty(
        "--header-h",
        `${el.offsetHeight}px`,
      );
    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}

export function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const headerRef = useRef(null);
  useHeaderHeightVar(headerRef);

  // Close the mobile menu and any dropdown when the route changes. Resetting
  // during render keeps this out of an effect, so there is no extra pass.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setOpenMenu(null);
  }

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={styles.announcement}>
        <img src={asset.frame673} alt="" className={styles.announcementImage} />
        <p className={styles.announcementText}>
          {site.announcement.lead}
          <Link to={site.announcement.href}>{site.announcement.link}</Link>
        </p>
      </div>

      <div className={styles.bar}>
        <div className={styles.barInner}>
          <BrandLockup />

          <nav aria-label="Primary" className={styles.nav}>
            {primaryNav.map((item) => {
              const active = isActive(item.href);
              const children = item.children;

              if (!children) {
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      styles.navLink,
                      active && styles.navLinkActive,
                    )}
                  >
                    {item.label}
                    <span
                      className={cx(
                        styles.navUnderline,
                        active && styles.navUnderlineActive,
                      )}
                    />
                  </Link>
                );
              }

              const expanded = openMenu === item.href;

              return (
                <div
                  key={item.href}
                  className={styles.dropdownWrap}
                  onMouseEnter={() => setOpenMenu(item.href)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(expanded ? null : item.href)}
                    className={cx(
                      styles.dropdownTrigger,
                      active && styles.dropdownTriggerActive,
                    )}
                  >
                    {item.label}
                    <img
                      src={asset.arrowDown01}
                      alt=""
                      className={cx(
                        styles.chevron,
                        expanded && styles.chevronOpen,
                      )}
                    />
                  </button>

                  {expanded ? (
                    <div className={styles.dropdown}>
                      <ul className={styles.dropdownList}>
                        {children.map((child) => (
                          <li key={child.href}>
                            <Link to={child.href}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className={styles.desktopCta}>
            <PrimaryButton to="/contact">Contact Us</PrimaryButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cx(styles.burger, open && styles.burgerOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {open ? (
          <nav id="mobile-nav" aria-label="Mobile" className={styles.mobileNav}>
            <ul className={styles.mobileList}>
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className={styles.mobileLink}>
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className={styles.mobileSubList}>
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link to={child.href}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
            <PrimaryButton to="/contact" block className={styles.mobileCta}>
              Contact Us
            </PrimaryButton>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
