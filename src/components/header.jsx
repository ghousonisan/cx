import { cx } from "@/lib/cx";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { asset } from "@/lib/assets";
import { primaryNav, site } from "@/lib/site";
import { useStartProject } from "@/lib/start-project";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { BrandLockup } from "./brand";
import { DarkButton } from "./ui";
import styles from "./header.module.css";

// Figma "Header tab" (Our Services open): two columns of three cards.
const megaOrder = [
  "custom-software-solutions",
  "web-and-app-development",
  "digital-marketing",
  "seo-and-sem",
  "ui-ux-and-product-design",
  "branding-and-creative-design",
];

// Badges: [x0,y0] is where a logo sits tucked behind the icon tile, [x1,y1]
// where it slides to on hover (Figma card "Variant2").
const megaMeta = {
  "web-and-app-development": {
    "icon": "/figma/nav-web.svg",
    "desc": "Turn search intent into visibility, traffic, and business opportunities.",
    "badges": [
      {
        "src": "/figma/nav-b-react.svg",
        "x0": 9,
        "y0": 11,
        "x1": -6,
        "y1": 44,
        "inset": "1.5px"
      },
      {
        "src": "/figma/nav-b-next.svg",
        "x0": 24,
        "y0": 16,
        "x1": 43,
        "y1": -8,
        "inset": "1.5px"
      }
    ]
  },
  "digital-marketing": {
    "icon": "/figma/nav-marketing.svg",
    "desc": "Connect your brand with the right audience and turn attention into action.",
    "badges": [
      {
        "src": "/figma/nav-b-analytics.svg",
        "x0": 10,
        "y0": 9,
        "x1": 43,
        "y1": -6,
        "inset": "19.67% 18.64% 18.62% 19.66%"
      },
      {
        "src": "/figma/nav-b-ads.svg",
        "x0": 26,
        "y0": 17,
        "x1": -7,
        "y1": 43,
        "inset": "27.31% 23.98% 27% 26.02%",
        "size": 14
      }
    ]
  },
  "seo-and-sem": {
    "icon": "/figma/nav-seo.svg",
    "desc": "Turn search intent into visibility, traffic, and business opportunities.",
    "badges": [
      {
        "src": "/figma/nav-b-ahref.svg",
        "x0": 10,
        "y0": 9,
        "x1": 43,
        "y1": -6,
        "inset": "6.08% 5.04% 5.03% 6.07%"
      },
      {
        "src": "/figma/nav-b-semrush.svg",
        "x0": 24,
        "y0": 16,
        "x1": -7,
        "y1": 42,
        "inset": "8.16%"
      }
    ]
  },
  "ui-ux-and-product-design": {
    "icon": "/figma/nav-uiux.svg",
    "desc": "Design experiences that feel simple, meaningful, and effortless to use.",
    "badges": [
      {
        "src": "/figma/nav-b-miro.svg",
        "x0": 10,
        "y0": 9,
        "x1": -6,
        "y1": 44,
        "inset": "18% 17% 17% 18%"
      },
      {
        "src": "/figma/nav-b-invision.svg",
        "x0": 25,
        "y0": 16,
        "x1": 43,
        "y1": -8,
        "inset": "0",
        "size": 14
      }
    ]
  },
  "custom-software-solutions": {
    "icon": "/figma/nav-custom.svg",
    "desc": "Create smarter workflows with software built specifically for your business.",
    "badges": [
      {
        "src": "/figma/nav-b-python.svg",
        "x0": 10,
        "y0": 9,
        "x1": -5,
        "y1": 43,
        "inset": "12.82% 11.78% 11.77% 12.8%"
      },
      {
        "src": "/figma/nav-b-docker.svg",
        "x0": 26,
        "y0": 17,
        "x1": 44,
        "y1": -6,
        "inset": "10.87% 9.7% 10.56% 11.73%",
        "size": 14
      }
    ]
  },
  "branding-and-creative-design": {
    "icon": "/figma/nav-branding.svg",
    "desc": "From strategy to visuals, we create brands that people remember.",
    "badges": [
      {
        "src": "/figma/nav-b-illustrator.svg",
        "x0": 10,
        "y0": 9,
        "x1": -7,
        "y1": 44,
        "inset": "18% 17% 17% 18%"
      },
      {
        "src": "/figma/nav-b-photoshop.svg",
        "x0": 25,
        "y0": 18,
        "x1": 41,
        "y1": -9,
        "inset": "18% 17% 17% 18%"
      }
    ]
  }
};

export function Header() {
  const { pathname } = useLocation();
  const { openModal } = useStartProject();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileSub, setMobileSub] = useState(null);
  const headerRef = useRef(null);

  // The page behind an open dropdown or the mobile menu must not scroll.
  useScrollLock(open || openMenu !== null);

  // Growing past the mobile breakpoint hides the burger menu, so close it
  // (and release the scroll lock) instead of leaving it open invisibly.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  // Expose the header's real rendered height as a CSS variable so sections
  // (e.g. the sticky-stacking service cards) can pin flush beneath it
  // instead of guessing a fixed offset.
  useEffect(() => {
    const node = headerRef.current;
    if (!node) return undefined;

    const setHeaderHeight = () => {
      document.documentElement.style.setProperty(
        "--header-h",
        `${node.offsetHeight}px`,
      );
    };

    setHeaderHeight();
    const observer = new ResizeObserver(setHeaderHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu and any dropdown when the route changes. Resetting
  // during render keeps this out of an effect, so there is no extra pass.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setOpenMenu(null);
    setMobileSub(null);
  }

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header ref={headerRef} className={styles.header}>
      {/* Dims the page behind an open dropdown or the mobile menu. */}
      {open || openMenu !== null ? (
        <div
          className={styles.scrim}
          aria-hidden
          onClick={() => {
            setOpen(false);
            setOpenMenu(null);
          }}
        />
      ) : null}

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
              const mega = item.href === "/services";

              return (
                <div
                  key={item.href}
                  className={cx(styles.dropdownWrap, mega && styles.megaWrap)}
                  onMouseEnter={() => setOpenMenu(item.href)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onFocus={() => setOpenMenu(item.href)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenMenu(null);
                    }
                  }}
                >
                  {/* Hover (or keyboard focus) opens the menu; the label
                      itself is not a click target. */}
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-haspopup="true"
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

                  {expanded && mega ? (
                    <div className={cx(styles.dropdown, styles.megaDropdown)}>
                      <ul className={styles.megaList}>
                        {megaOrder.map((slug) => {
                          const child = children.find((c) =>
                            c.href.endsWith(`/${slug}`),
                          );
                          if (!child) return null;
                          const meta = megaMeta[slug];
                          return (
                            <li key={slug}>
                              <Link to={child.href} className={styles.megaCard}>
                                <span className={styles.megaIcon}>
                                  {meta.badges.map((b) => (
                                    <span
                                      key={b.src}
                                      className={styles.megaBadge}
                                      style={{
                                        left: b.x0,
                                        top: b.y0,
                                        width: b.size ?? 14.585,
                                        height: b.size ?? 14.585,
                                        "--bx": `${b.x1 - b.x0}px`,
                                        "--by": `${b.y1 - b.y0}px`,
                                      }}
                                    >
                                      <span
                                        className={styles.megaBadgeInner}
                                        style={{ inset: b.inset }}
                                      >
                                        <img src={b.src} alt="" />
                                      </span>
                                    </span>
                                  ))}
                                  <span className={styles.megaTile}>
                                    <img src={meta.icon} alt="" />
                                  </span>
                                </span>
                                <span className={styles.megaText}>
                                  <span className={styles.megaTitle}>
                                    {child.label}
                                  </span>
                                  <span className={styles.megaDesc}>
                                    {meta.desc}
                                  </span>
                                </span>
                                <img
                                  src={asset.arrowRight02}
                                  alt=""
                                  className={styles.megaArrow}
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ) : null}

                  {expanded && !mega ? (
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
            <DarkButton onClick={openModal} withArrow className={styles.contactBtn}>
              Start a project
            </DarkButton>
          </div>

          <button
            type="button"
            onClick={() => {
              setOpen((value) => !value);
              setMobileSub(null);
            }}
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
              {primaryNav.map((item) => {
                if (!item.children) {
                  return (
                    <li key={item.href}>
                      <Link to={item.href} className={styles.mobileLink}>
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const expanded = mobileSub === item.href;
                const mega = item.href === "/services";
                return (
                  <li key={item.href}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileSub(expanded ? null : item.href)
                      }
                      className={cx(
                        styles.mobileLink,
                        styles.mobileToggle,
                        expanded && styles.mobileToggleOpen,
                      )}
                    >
                      {item.label}
                      <img
                        src={asset.arrowDown01}
                        alt=""
                        className={cx(
                          styles.mobileChevron,
                          expanded && styles.mobileChevronOpen,
                        )}
                      />
                    </button>
                    {expanded && mega ? (
                      <ul className={styles.mobileCards}>
                        {megaOrder.map((slug) => {
                          const child = item.children.find((c) =>
                            c.href.endsWith(`/${slug}`),
                          );
                          if (!child) return null;
                          return (
                            <li key={slug}>
                              <Link to={child.href} className={styles.mobileCard}>
                                <span className={styles.mobileCardIcon}>
                                  <img src={megaMeta[slug].icon} alt="" />
                                </span>
                                <span className={styles.mobileCardTitle}>
                                  {child.label}
                                </span>
                                <img
                                  src={asset.arrowRight02}
                                  alt=""
                                  className={styles.mobileCardArrow}
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ) : null}
                    {expanded && !mega ? (
                      <ul className={styles.mobileSubList}>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link to={child.href}>{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <DarkButton
              onClick={() => {
                setOpen(false);
                openModal();
              }}
              withArrow
              className={styles.mobileCta}
            >
              Start a project
            </DarkButton>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
