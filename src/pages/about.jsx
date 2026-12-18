import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/use-page-meta";
import { useStartProject } from "@/lib/start-project";
import { Container, HeroPill, PrimaryButton, SectionHeading,  } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import styles from "./about.module.css";

/* Hero — three concentric orbits carrying the tools we work with. */
const aboutLogo = (path) =>
  `/about%20logo/${path.split("/").map(encodeURIComponent).join("/")}`;

const orbits = [
  {
    ring: asset.ellipse3,
    size: 226.82,
    logos: [
      { icon: aboutLogo("Figma.svg"), label: "Figma" },
      { icon: aboutLogo("Miro.svg"), label: "Miro" },
      { icon: aboutLogo("Diamond.svg"), label: "Sketch" },
      { icon: aboutLogo("Ai.svg"), label: "Illustrator" },
      { icon: aboutLogo("Photoshop.svg"), label: "Photoshop" },
      { icon: aboutLogo("Canva.svg"), label: "Canva" },
    ],
  },
  {
    ring: asset.ellipse4,
    size: 301.79,
    logos: [
      { icon: aboutLogo("html 5.svg"), label: "HTML5" },
      { icon: aboutLogo("css 3.svg"), label: "CSS3" },
      { icon: aboutLogo("js.svg"), label: "JavaScript" },
      { icon: aboutLogo("nextjs-original.svg"), label: "Next.js" },
      { icon: aboutLogo("react.svg"), label: "React" },
      { icon: aboutLogo("CodePen.svg"), label: "CodePen" },
    ],
  },
  {
    ring: asset.ellipse5,
    size: 386.7,
    logos: [
      { icon: aboutLogo("Semrush.svg"), label: "Semrush" },
      { icon: aboutLogo("Buffer.svg"), label: "Buffer" },
      { icon: aboutLogo("Ahref.svg"), label: "Ahrefs" },
      { icon: aboutLogo("Google Ads.svg"), label: "Google Ads" },
      { icon: aboutLogo("Google Analytics.svg"), label: "Google Analytics" },
      { icon: aboutLogo("Mailchimp.svg"), label: "Mailchimp" },
    ],
  },
];

const orbitDurations = [24, 32, 42];

function Orbits() {
  return (
    <div className={styles.orbits}>
      <div className={styles.orbitCenter}>
        <img src={asset.cxLogomark} alt="CX" />
      </div>
      {orbits.map((orbit, orbitIndex) => {
        const duration = orbitDurations[orbitIndex % orbitDurations.length];
        const reverse = orbitIndex % 2 === 1;
        return (
          <div
            key={orbit.ring}
            className={styles.orbit}
            style={{ width: orbit.size, height: orbit.size }}
          >
            <div
              className={styles.orbitSpinner}
              style={{
                animationDuration: `${duration}s`,
                animationDirection: reverse ? "reverse" : "normal",
              }}
            >
              <img src={orbit.ring} alt="" className={styles.orbitRing} />
              {orbit.logos.map((logo, index) => {
                const angle =
                  (index / orbit.logos.length) * 2 * Math.PI - Math.PI / 2;
                const radius = orbit.size / 2;
                return (
                  <span
                    key={logo.label}
                    className={styles.orbitLogo}
                    style={{
                      left: `calc(50% + ${Math.cos(angle) * radius}px - 17px)`,
                      top: `calc(50% + ${Math.sin(angle) * radius}px - 17px)`,
                      animationDuration: `${duration}s`,
                      animationDirection: reverse ? "normal" : "reverse",
                    }}
                  >
                    <img src={logo.icon} alt={logo.label} />
                  </span>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const metrics = [
  {
    value: "25+",
    label: "Projects Delivered",
    body: "From websites to Products, each project delivered with precision and purpose.",
  },
  {
    value: "100%",
    label: "Client Satisfaction",
    body: "Built on trust, communication, and solutions that truly meet business goals.",
  },
  {
    value: "10+",
    label: "Industries Served",
    body: "Partnering with businesses across diverse sectors to drive digital growth.",
  },
  {
    value: "1.5",
    label: "Years of Experience",
    body: "Years spent helping businesses build, scale, and succeed through technology.",
  },
];

const differentiators = [
  {
    icon: aboutLogo("1/layers-01.svg"),
    title: "One Team, Every Solution",
    body: "Websites, apps, CRM, ERP and automation — one partner across your entire digital stack, not a patchwork of vendors.",
  },
  {
    icon: aboutLogo("1/tic-tac-toe.svg"),
    title: "Strategy Before Code",
    body: "We start by understanding your business goals, not your feature list — every project begins with strategy.",
  },
  {
    icon: aboutLogo("1/auto-conversations.svg"),
    title: "Built to Scale With You",
    body: "Every solution and service is engineered for future growth and development, so you won’t outgrow what we build.",
  },
  {
    icon: aboutLogo("1/checkmark-badge-01.svg"),
    title: "Affordable, Without Cutting Corners",
    body: "High-quality technology made accessible to startups and growing businesses, not just enterprises with big budgets.",
  },
];

const linkedinIcon = (
  <svg viewBox="0 0 24 24" className={styles.socialSvg} aria-hidden="true">
    <rect width="24" height="24" rx="5" fill="#0A66C2" />
    <path
      d="M7.5 10v7M7.5 7.2v.3M11.2 17v-4.1c0-1.5 1-2.4 2.2-2.4 1.2 0 1.9.8 1.9 2.4V17M11.2 10v7"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const youtubeIcon = (
  <svg viewBox="0 0 24 24" className={styles.socialSvg} aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="4.5" fill="#FF0000" />
    <path d="M10 9l5.5 3L10 15V9z" fill="#fff" />
  </svg>
);

const facebookIcon = (
  <svg viewBox="0 0 24 24" className={styles.socialSvg} aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#1877F2" />
    <path
      d="M13.5 12.8h2l.4-2.5h-2.4V8.8c0-.7.3-1.3 1.3-1.3h1.2V5.3c-.4-.1-1-.2-1.8-.2-2 0-3.2 1.2-3.2 3.4v1.8H8.9v2.5H11v6.2h2.5v-6.2z"
      fill="#fff"
    />
  </svg>
);

const instagramIcon = (
  <svg viewBox="0 0 24 24" className={styles.socialSvg} aria-hidden="true">
    <defs>
      <linearGradient id="igGrad" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F58529" />
        <stop offset="50%" stopColor="#DD2A7B" />
        <stop offset="100%" stopColor="#8134AF" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#igGrad)" />
    <rect x="6.5" y="6.5" width="11" height="11" rx="3.2" stroke="#fff" strokeWidth="1.7" fill="none" />
    <circle cx="12" cy="12" r="2.6" stroke="#fff" strokeWidth="1.7" fill="none" />
    <circle cx="15.4" cy="8.6" r="0.9" fill="#fff" />
  </svg>
);

const xIcon = (
  <svg viewBox="0 0 24 24" className={styles.socialSvg} aria-hidden="true">
    <path
      d="M17.6 4h2.9l-6.3 7.2L21.5 20h-5.8l-4.5-5.9L6 20H3.1l6.7-7.7L2.8 4h5.9l4.1 5.4L17.6 4zm-1 14.3h1.6L7.8 5.6H6.1l10.5 12.7z"
      fill="#111827"
    />
  </svg>
);

const shopIcon = (
  <svg viewBox="0 0 24 24" className={styles.socialSvg} aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#16A34A" />
    <path
      d="M7 9.5l.7-3.5h8.6l.7 3.5M7 9.5h10M7 9.5l-.6 8.2c0 .7.5 1.3 1.2 1.3h8.8c.7 0 1.2-.6 1.2-1.3l-.6-8.2M9.5 9.5v1.3a2.5 2.5 0 0 0 5 0V9.5"
      stroke="#fff"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const socialNodes = [
  { name: "LinkedIn", icon: linkedinIcon },
  { name: "YouTube", icon: youtubeIcon },
  { name: "Facebook", icon: facebookIcon },
  { name: "Instagram", icon: instagramIcon },
  { name: "X", icon: xIcon },
];

const socialNodesShop = [
  { name: "LinkedIn", icon: linkedinIcon },
  { name: "YouTube", icon: youtubeIcon },
  { name: "Shop", icon: shopIcon },
  { name: "Instagram", icon: instagramIcon },
  { name: "X", icon: xIcon },
];

const avatarTrio = [asset.ellipse14, asset.ellipse15, asset.ellipse17];

const topLines = [
  "M128 0 V14 H22 V28",
  "M128 0 V14 H75 V28",
  "M128 0 V28",
  "M128 0 V14 H181 V28",
  "M128 0 V14 H234 V28",
];
const bottomLines = [
  "M22 0 V14 H104 V28",
  "M75 0 V14 H116 V28",
  "M128 0 V28",
  "M181 0 V14 H140 V28",
  "M234 0 V14 H152 V28",
];

function DiagramConnectors() {
  return (
    <svg viewBox="0 0 256 28" className={styles.diagramConnectors} aria-hidden="true">
      {topLines.map((d) => (
        <path key={d} d={d} fill="none" stroke="#E5E7EB" strokeWidth="1.2" />
      ))}
    </svg>
  );
}

function AvatarRow() {
  return (
    <div className={styles.avatarRow}>
      {avatarTrio.map((src, index) => (
        <img key={src + index} src={src} alt="" className={styles.avatarDot} />
      ))}
      <span className={styles.avatarMore}>5+</span>
    </div>
  );
}

/* "Build a strong digital presence" — social footprint with total visitors. */
function PresenceDiagram() {
  return (
    <div className={styles.growthDiagramBox}>
      <div className={styles.growthUrlPill}>www.Inilaxa.com</div>
      <DiagramConnectors />
      <div className={styles.socialRow}>
        {socialNodes.map((node) => (
          <div key={node.name} className={styles.socialTile} title={node.name}>
            {node.icon}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 256 28" className={styles.diagramConnectors} aria-hidden="true">
        {bottomLines.map((d) => (
          <path key={d} d={d} fill="none" stroke="#E5E7EB" strokeWidth="1.2" />
        ))}
      </svg>
      <div className={styles.visitorsCard}>
        <span className={styles.visitorsBadge}>980</span>
        <div className={styles.visitorsMeta}>
          <span className={styles.visitorsLabel}>Total Visitors</span>
          <span className={styles.visitorsCaption}>Increased by 12% This Month</span>
        </div>
      </div>
    </div>
  );
}

/* "Reach more customers online" — social reach with lead stats. */
function LeadsDiagram() {
  return (
    <div className={styles.growthDiagramBox}>
      <div className={styles.growthUrlPill}>www.Inilaxa.com</div>
      <DiagramConnectors />
      <div className={styles.socialRow}>
        {socialNodesShop.map((node) => (
          <div key={node.name} className={styles.socialTile} title={node.name}>
            {node.icon}
          </div>
        ))}
      </div>
      <AvatarRow />
      <div className={styles.statRow}>
        {[
          { value: "500+", label: "New Leads" },
          { value: "3K+", label: "Bookings" },
          { value: "1K+", label: "Orders" },
        ].map((stat) => (
          <div key={stat.label} className={styles.statCell}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* "Automate business processes" — invite, booking and a reminder email. */
function AutomateDiagram() {
  return (
    <div className={styles.growthDiagramBox}>
      <div className={styles.growthUrlPill}>Developers Meet</div>
      <DiagramConnectors />
      <AvatarRow />
      <div className={styles.bottomPill}>Dates Booked</div>
      <div className={styles.reminderCard}>
        <span className={styles.reminderIcon}>
          <img src={asset.gmail} alt="" />
        </span>
        <div className={styles.reminderMeta}>
          <span className={styles.visitorsLabel}>Meeting Reminder</span>
          <span className={styles.visitorsCaption}>
            Just a friendly reminder about your upcoming meeting.
          </span>
        </div>
      </div>
    </div>
  );
}

/* "Increase brand visibility" — social footprint with engagement stats. */
function VisibilityDiagram() {
  return (
    <div className={styles.growthDiagramBox}>
      <div className={styles.growthUrlPill}>www.Inilaxa.com</div>
      <DiagramConnectors />
      <div className={styles.socialRow}>
        {socialNodes.map((node) => (
          <div key={node.name} className={styles.socialTile} title={node.name}>
            {node.icon}
          </div>
        ))}
      </div>
      <div className={styles.bottomPill}>Social Media Management</div>
      <div className={cx(styles.statRow, styles.statRowWide)}>
        {[
          { value: "500+", label: "New Connections" },
          { value: "50+", label: "Total Views" },
          { value: "100K+", label: "Post Likes" },
          { value: "1K+", label: "Video Shares" },
        ].map((stat) => (
          <div key={stat.label} className={styles.statCell}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* "Generate measurable business results" — KPI tiles. */
function KpiDiagram() {
  const stats = [
    { icon: asset.chartIncrease, value: "$16,533", label: "Total Revenue" },
    { icon: asset.usersRound, value: "345", label: "New Customers" },
    { icon: asset.analytics01, value: "3.44%", label: "Conversion Rate" },
  ];

  return (
    <div className={styles.growthDiagramBox}>
      <div className={styles.growthUrlPill}>www.Inilaxa.com</div>
      <DiagramConnectors />
      <div className={styles.socialRow}>
        {socialNodesShop.map((node) => (
          <div key={node.name} className={styles.socialTile} title={node.name}>
            {node.icon}
          </div>
        ))}
      </div>
      <div className={styles.bottomPill}>Key Performance Indicators</div>
      <div className={styles.kpiList}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.kpiRow}>
            <span className={styles.kpiIcon}>
              <img src={stat.icon} alt="" />
            </span>
            <div className={styles.visitorsMeta}>
              <span className={styles.visitorsLabel}>{stat.value}</span>
              <span className={styles.visitorsCaption}>{stat.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const growthCards = [
  {
    title: "Build a strong digital presence",
    body: "Build a strong and professional digital presence that reflects your brand identity and connects with your target audience.",
    diagram: PresenceDiagram,
  },
  {
    title: "Reach more customers online",
    body: "Expand your reach across digital channels, connect with the right audience, and turn potential customers into loyal clients.",
    diagram: LeadsDiagram,
  },
  {
    title: "Automate business processes",
    body: "Simplify repetitive tasks with smart automation to save time, reduce manual effort, and streamline your business operations.",
    diagram: AutomateDiagram,
  },
  {
    title: "Increase brand visibility",
    body: "Boost your brand's visibility across digital platforms, reach the right audience, and build lasting brand recognition.",
    diagram: VisibilityDiagram,
  },
  {
    title: "Generate measurable business results",
    body: "Track key performance metrics, measure your growth, and make data-driven decisions that deliver tangible business outcomes.",
    diagram: KpiDiagram,
  },
];

/* Cards stack and pin as you scroll, matching the Home page Services section. */
function GrowthStack({ items, lastCardRef }) {
  return (
    <div className={styles.growthStack}>
      {items.map((item, index) => {
        const Diagram = item.diagram;
        return (
          <div
            key={item.title}
            ref={index === items.length - 1 ? lastCardRef : undefined}
            className={styles.growthCard}
          >
            <Diagram />

            <div className={styles.growthText}>
              <h3 className={styles.growthTitle}>{item.title}</h3>
              <p className={styles.growthBody}>{item.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const builds = [
  {
    icon: asset.webDesign02,
    accent: "#B80054",
    tint: "rgba(184, 0, 84, 0.06)",
    title: "Websites and Apps",
    body: "Clean, responsive websites designed to represent your brand clearly across every device.",
  },
  {
    icon: asset.code,
    accent: "#9B30B3",
    tint: "rgba(155, 48, 179, 0.06)",
    title: "Custom Software Solutions",
    body: "Software engineered from the ground up to match your business’s unique needs and processes.",
  },
  {
    icon: asset.database,
    accent: "#E86A24",
    tint: "rgba(232, 106, 36, 0.06)",
    title: "CRM & ERP Systems",
    body: "One connected system to manage customer relationships and business operations efficiently.",
  },
  {
    icon: asset.artificialIntelligence06,
    accent: "#168A52",
    tint: "rgba(22, 138, 82, 0.06)",
    title: "AI-Powered Automation",
    body: "AI automation that streamlines repetitive workflows, saving time and reducing human error.",
  },
  {
    icon: asset.marketing,
    accent: "#029FE3",
    tint: "rgba(2, 159, 227, 0.06)",
    title: "Digital Marketing Campaigns",
    body: "Data-driven marketing strategies that help you reach the right audience and grow steadily.",
  },
  {
    icon: asset.paintBoard,
    accent: "#D69819",
    tint: "rgba(214, 152, 25, 0.06)",
    title: "Branding-Creative Designs",
    body: "Brand identities crafted to reflect who you are and make a lasting impression on customers.",
  },
];

function useInView(options = 0.2) {
  const observerOptions =
    typeof options === "number" ? { threshold: options } : options;
  const {
    threshold = 0,
    rootMargin = "0px",
    once = true,
    resetRef,
  } = observerOptions;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const triggerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) triggerObserver.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    triggerObserver.observe(el);

    if (once) {
      return () => triggerObserver.disconnect();
    }

    const resetTarget = resetRef?.current ?? el;
    const resetObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setVisible(false);
        }
      },
      { threshold: 0, rootMargin: "0px" },
    );
    resetObserver.observe(resetTarget);

    return () => {
      triggerObserver.disconnect();
      resetObserver.disconnect();
    };
  }, [threshold, rootMargin, once, resetRef]);

  return [ref, visible];
}

function MetricsGrid({ items, visible }) {
  return (
    <dl className={cx(styles.metrics, visible && styles.metricsVisible)}>
      {items.map((metric, index) => {
        const isLeft = index < items.length / 2;
        const isOuter = index === 0 || index === items.length - 1;
        return (
          <div
            key={metric.label}
            className={cx(
              styles.metric,
              isLeft ? styles.metricLeft : styles.metricRight,
            )}
            style={{ transitionDelay: isOuter ? "250ms" : "0ms" }}
          >
            <dt className={styles.metricValue}>{metric.value}</dt>
            <dd className={styles.metricBody}>
              <span className={styles.metricLabel}>{metric.label}</span>
              <span className={styles.metricNote}>{metric.body}</span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

function DifferentiatorsGrid({ items, row1Visible, row2Visible, row1Ref }) {
  return (
    <ul className={styles.cards}>
      {items.map((item, index) => {
        const isRow2 = index >= items.length / 2;
        const cardVisible = isRow2 ? row2Visible : row1Visible;

        return (
          <li
            key={item.title}
            ref={index === 0 ? row1Ref : undefined}
            className={cx(
              styles.diffCard,
              index % 2 === 0 ? styles.diffCardLeft : styles.diffCardRight,
              cardVisible && styles.diffCardVisible,
            )}
          >
            <span className={styles.diffIcon}>
              <img src={item.icon} alt="" />
            </span>
            <div className={styles.cardText}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardBody}>{item.body}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function BuildsGrid({ items, visible }) {
  return (
    <ul
      className={cx(
        styles.cards,
        styles.buildGrid,
        visible && styles.buildVisible,
      )}
    >
      {items.map((item, index) => (
        <li
          key={item.title}
          className={styles.buildCard}
          style={{
            "--build-tint": item.tint,
            transitionDelay: `${index * 90}ms`,
          }}
        >
          <span
            className={styles.buildIcon}
            style={{ backgroundColor: item.accent }}
          >
            <img src={item.icon} alt="" />
          </span>
          <div className={styles.cardText}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardBody}>{item.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  const { openModal } = useStartProject();
  const [metricsSectionRef, metricsVisible] = useInView({
    threshold: 0,
    rootMargin: "0px 0px -50% 0px",
    once: false,
  });
  const [diffSectionRef, diffRow1Visible] = useInView({
    threshold: 0,
    rootMargin: "0px 0px -50% 0px",
    once: false,
  });
  const [diffRow1Ref, diffRow2Visible] = useInView({
    threshold: 0,
    rootMargin: "0px 0px -50% 0px",
    once: false,
    resetRef: diffSectionRef,
  });
  const [buildSectionRef, buildVisible] = useInView({
    threshold: 0,
    rootMargin: "0px 0px -50% 0px",
    once: false,
  });
  const [introRef, introVisible] = useInView(0.2);
  const growthWrapRef = useRef(null);
  const growthHeadingRef = useRef(null);
  const growthLastCardRef = useRef(null);

  useLayoutEffect(() => {
    const wrapNode = growthWrapRef.current;
    const headingNode = growthHeadingRef.current;
    const lastCardNode = growthLastCardRef.current;
    if (!wrapNode || !headingNode || !lastCardNode) return undefined;

    const updateMetrics = () => {
      const headingH = headingNode.offsetHeight;
      wrapNode.style.setProperty("--growth-heading-h", `${headingH}px`);

      const headingTop =
        parseFloat(window.getComputedStyle(headingNode).top) || 0;
      const cardTop =
        parseFloat(window.getComputedStyle(lastCardNode).top) || 0;
      const pinnedGap = Math.max(0, cardTop - (headingTop + headingH));
      const tail = pinnedGap + lastCardNode.offsetHeight;

      wrapNode.style.setProperty("--growth-tail", `${tail}px`);
    };

    updateMetrics();
    const observer = new ResizeObserver(updateMetrics);
    observer.observe(headingNode);
    observer.observe(lastCardNode);
    window.addEventListener("resize", updateMetrics);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMetrics);
    };
  }, []);

  usePageMeta(
    "About Us",
    "From websites to automation, we combine strategy and innovation to help you establish a stronger digital presence and run a smarter business.",
  );

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.heroInner}>
          <div className={styles.copy}>
            <HeroPill>About Us</HeroPill>
            <h1 className={styles.title}>
              We build technology that moves{" "}
              <span className={styles.accent}>Businesses forward</span>
            </h1>
            <p className={styles.subtitle}>
              From websites to automation, we combine strategy and innovation to
              help you establish a stronger digital presence and run a smarter
              business.
            </p>
            <PrimaryButton onClick={openModal} className={styles.heroCta}>
              Start a Project
            </PrimaryButton>
          </div>

          <div className={styles.orbitsClip}>
            <Orbits />
          </div>
        </Container>
      </section>

      <section ref={metricsSectionRef} className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title="Driving measurable growth for our clients"
            subtitle="From startups to growing enterprises, our work speaks through the numbers behind it."
            className={styles.leftHeading}
          />

          <MetricsGrid items={metrics} visible={metricsVisible} />
        </Container>
      </section>

      <section ref={buildSectionRef} className={styles.buildSection}>
        <Container className={styles.stack}>
          <SectionHeading
            title="What We Build"
            subtitle="Solutions that help businesses grow and succeed — every one designed with performance, scalability, and user experience in mind."
            className={styles.centeredHeading}
          />

          <BuildsGrid items={builds} visible={buildVisible} />
        </Container>
      </section>

      <section ref={diffSectionRef} className={styles.section}>
        <Container>
          <div className={styles.diffPanel}>
            <SectionHeading
              title="Design. Build. Grow."
              subtitle="From first idea to final launch and beyond, we stay with you at every step."
              className={styles.centeredHeading}
            />

            <DifferentiatorsGrid
              items={differentiators}
              row1Visible={diffRow1Visible}
              row2Visible={diffRow2Visible}
              row1Ref={diffRow1Ref}
            />
          </div>
        </Container>
      </section>

      <section ref={introRef} className={styles.section}>
        <Container
          className={cx(styles.introGrid, introVisible && styles.introVisible)}
        >
          <div className={styles.introLeft}>
            <h2 className={styles.introTitle}>
              Everything we create is designed with{" "}
              <span className={styles.accent}>growth in mind.</span>
            </h2>
            <p className={styles.introSubtitle}>
              From startups to growing enterprises, our work speaks through
              the numbers behind it.
            </p>
          </div>

          <div className={styles.introRight}>
            <p className={styles.introLead}>
              We believe technology should simplify business operations and
              create opportunities for growth.
            </p>
            <p className={styles.introBody}>
              Whether it&apos;s a website, mobile application, software
              platform, or marketing campaign, our solutions are built to
              scale alongside your business. We focus on creating systems
              that support future expansion, improve customer experiences,
              and deliver lasting value.
            </p>
            <p className={styles.introBody}>
              At Cipher MuteX, we don&apos;t just build digital products—we
              build foundations for growth, innovation, and success.
            </p>
          </div>
        </Container>
      </section>

      {/* <section className={styles.growthSection}>
        <Container className={cx(styles.stack, styles.growthInner)}>
          <div ref={growthWrapRef} className={styles.growthWrap}>
            <div aria-hidden className={styles.growthHeadingSlot} />
            <div className={styles.growthHeadingTrack}>
              <div ref={growthHeadingRef} className={styles.growthHeading}>
                <SectionHeading
                  title={
                    <span className={styles.growthTitleGradient}>
                      We Focus on Your Digital Growth
                    </span>
                  }
                  subtitle="we don't just build digital products—we build foundations for growth, innovation, and success."
                  className={styles.centeredHeading}
                />
              </div>
            </div>

            <GrowthStack items={growthCards} lastCardRef={growthLastCardRef} />
          </div>
        </Container>
      </section> */}


      <CtaPanel
        title="Your Next Digital Move Starts Here."
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
      />
    </>
  );
}
