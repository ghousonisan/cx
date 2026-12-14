import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/use-page-meta";
import { useStartProject } from "@/lib/start-project";
import { Container, HeroPill, PrimaryButton, SecondaryButton, SectionHeading,  } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import { useScheduleCall } from "@/components/schedule-call";
import styles from "./work-flow.module.css";

/** The six orbit chips in the hero illustration, at their Figma positions. */
const orbit = [
  { icon: asset.squareChartGantt, label: "Plan", colors: ["#028adc", "#1dd3f5", "#eaf6ff"], left: 56, top: 0, size: 64, at: 0.21 },
  { icon: asset.search01, label: "Research", colors: ["#a24bd9", "#e06ad0", "#f7ecff"], left: 228, top: 0.3, size: 64, at: 0.06 },
  { icon: asset.paintBoard, label: "Design", colors: ["#ff4fa3", "#ff8a5b", "#fff0f7"], left: 58.7, top: 123.74, size: 58.47, at: 0.42 },
  { icon: asset.codeXml, label: "Code", colors: ["#0fb87f", "#2dd4bf", "#e6fbf4"], left: 230.8, top: 123.74, size: 58.47, at: 0.57 },
  { icon: asset.startUp01, label: "Launch", colors: ["#f26b21", "#ffb02e", "#fff3e8"], left: 58.7, top: 257.39, size: 58.47, at: 0.93 },
  { icon: asset.shieldCheck, label: "Test", colors: ["#3aa54a", "#8fda57", "#eefae6"], left: 230.8, top: 257.39, size: 58.47, at: 0.79 },
];

const ORBIT_PATH =
  "M 336 32 H 42 Q 14 32 14 60 V 125 Q 14 153 42 153 H 306 Q 334 153 334 181 V 258.6 Q 334 286.6 306 286.6 H 12";

function OrbitDiagram() {
  const pathRef = useRef(null);
  const [state, setState] = useState(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return reduced
      ? { p: 1, x: 12, y: 286.6, opacity: 1 }
      : { p: 0, x: 336, y: 32, opacity: 1 };
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let frame = null;
    const drawMs = 4600;
    const holdMs = 1800;
    const fadeMs = 600;
    const cycleMs = drawMs + holdMs + fadeMs;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = (now - start) % cycleMs;
      const path = pathRef.current;

      if (elapsed <= drawMs) {
        const t = elapsed / drawMs;
        const p = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
        const len = path ? path.getTotalLength() : 0;
        const pt =
          path && len ? path.getPointAtLength(p * len) : { x: 336, y: 32 };
        setState({ p, x: pt.x, y: pt.y, opacity: 1 });
      } else if (elapsed <= drawMs + holdMs) {
        setState({ p: 1, x: 12, y: 286.6, opacity: 1 });
      } else {
        const fadeProgress = (elapsed - drawMs - holdMs) / fadeMs;
        setState({
          p: 1,
          x: 12,
          y: 286.6,
          opacity: Math.max(0, 1 - fadeProgress),
        });
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.orbitClip}>
      <div className={styles.orbitStage} style={{ opacity: state.opacity }}>
        <svg
          viewBox="0 0 348 317"
          className={styles.orbitTrack}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="workflow-track-grad"
              gradientUnits="userSpaceOnUse"
              x1="336"
              y1="32"
              x2="12"
              y2="286.6"
            >
              <stop offset="0%" stopColor="#006FF7" />
              <stop offset="100%" stopColor="#16B3E8" />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            d={ORBIT_PATH}
            pathLength="1000"
            fill="none"
            stroke="url(#workflow-track-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="1000 1005"
            strokeDashoffset={1000 * (1 - state.p)}
            opacity={state.p > 0.002 ? 1 : 0}
          />
          <circle cx="336" cy="32" r="8.5" fill="#006FF7" />
          <circle
            cx="12"
            cy="286.6"
            r="8.5"
            fill="#16B3E8"
            opacity={state.p >= 0.99 ? 1 : 0}
          />
          {state.p < 0.99 && (
            <>
              <circle cx={state.x} cy={state.y} r="13" fill="rgba(22, 179, 232, 0.24)" />
              <circle cx={state.x} cy={state.y} r="7.5" fill="#02A6DC" />
            </>
          )}
        </svg>
        {orbit.map((chip) => {
          const active = state.p >= chip.at;
          return (
            <span
              key={chip.label}
              className={cx(
                styles.orbitChip,
                active && styles.orbitChipActive,
              )}
              style={{
                left: chip.left,
                top: chip.top,
                width: chip.size,
                height: chip.size,
                "--chip-a": chip.colors[0],
                "--chip-b": chip.colors[1],
                "--chip-tint": chip.colors[2],
                "--chip-icon": `url("${chip.icon}")`,
              }}
            >
              <span role="img" aria-label={chip.label} className={styles.orbitGlyph} />
            </span>
          );
        })}
      </div>
    </div>
  );
}

const phases = [
  {
    number: "01",
    title: "Research",
    lead: "Understanding your business goals and requirements.",
    body: "This is where every assumption gets tested before anything gets built. We sit down with your team to understand the business behind the brief — not just what you want built, but why, who it’s for, and what success looks like six months after launch.",
    icon: asset.search01,
    topIcon: asset.codeXml,
    tint: "rgba(0, 111, 247, 0.54)",
    badge: "linear-gradient(to bottom, #e97735, #ffbc64)",
    accent: "#e97735",
    iconFilter:
      "brightness(0) saturate(100%) invert(56%) sepia(67%) saturate(1589%) hue-rotate(344deg) brightness(96%) contrast(92%)",
    features: [
      { icon: asset.userSearch02, label: "Research" },
      { icon: asset.progress04, label: "Competitor Analysis" },
      { icon: asset.identityCard, label: "User Personal" },
      { icon: asset.waypoints, label: "User Journey" },
    ],
  },
  {
    number: "02",
    title: "Planning",
    lead: "Creating a strategic roadmap for project success.",
    body: "Discovery tells us what matters; Planning turns that into a sequence of decisions. This is the phase where scope gets real — what’s in v1, what’s a fast-follow, and what the critical path looks like.",
    icon: asset.squareChartGantt,
    tint: "rgba(22, 179, 232, 0.5)",
    badge: "linear-gradient(to bottom, #006ff7, #16b3e8)",
    accent: "#006ff7",
    iconFilter:
      "brightness(0) saturate(100%) invert(31%) sepia(98%) saturate(2634%) hue-rotate(207deg) brightness(99%) contrast(103%)",
    features: [
      { icon: asset.calendar03, label: "Project Planning" },
      { icon: asset.codeXml, label: "Development" },
      { icon: asset.quiz03, label: "Testing" },
      { icon: asset.startUp01, label: "Launch and Support" },
    ],
  },
  {
    number: "03",
    title: "Design",
    lead: "Creating a strategic roadmap for project success.",
    body: "Design translates the strategy into something people actually experience. This runs from rough structure to pixel-perfect detail, with your input built into the process rather than saved for one big reveal.",
    icon: asset.paintBoard,
    topIcon: asset.figma,
    tint: "rgba(0, 111, 247, 0.54)",
    badge: "linear-gradient(to bottom, #168a52, #1dd399)",
    accent: "#168a52",
    iconFilter:
      "brightness(0) saturate(100%) invert(36%) sepia(74%) saturate(564%) hue-rotate(106deg) brightness(92%) contrast(90%)",
    features: [
      { icon: asset.flowchart02, label: "Initial Design" },
      { icon: asset.layoutTemplate, label: "Modular Architecture" },
      { icon: asset.figma, label: "Seamless Integration" },
      { icon: asset.quiz03, label: "Secure Systems" },
    ],
  },
  {
    number: "04",
    title: "Development",
    lead: "Creating a strategic roadmap for project success.",
    body: "This is where design becomes a working product. We build with the next two years in mind, not just launch day — code that can scale, integrate, and be maintained without a rewrite.",
    icon: asset.codeXml,
    tint: "rgba(0, 111, 247, 0.54)",
    badge: "linear-gradient(to bottom, #1C21AC, #CB55DD)",
    accent: "#7d2ae7",
    iconFilter:
      "brightness(0) saturate(100%) invert(21%) sepia(88%) saturate(4684%) hue-rotate(263deg) brightness(93%) contrast(96%)",
    features: [
      { icon: asset.layers01, label: "Scalable Code" },
      { icon: asset.flowConnection, label: "Modular Architecture" },
      { icon: asset.api, label: "Seamless Integration" },
      { icon: asset.encrypt, label: "Secure Systems" },
    ],
  },
  {
    number: "05",
    title: "Testing",
    lead: "Creating a strategic roadmap for project success.",
    body: "Nothing ships on faith. This phase exists to catch what the first four phases couldn’t — the edge cases, the slow queries, the broken flow on an older Android device.",
    icon: asset.startUp01,
    topIcon: asset.userCheck01,
    tint: "rgba(0, 111, 247, 0.54)",
    badge: "linear-gradient(to bottom, #e97735, #d91c5c)",
    accent: "#d91c5c",
    iconFilter:
      "brightness(0) saturate(100%) invert(19%) sepia(87%) saturate(3826%) hue-rotate(326deg) brightness(91%) contrast(94%)",
    features: [
      { icon: asset.usersRound, label: "Total Testers" },
      { icon: asset.cursorDisabled01, label: "Misclick Rate" },
      { icon: asset.clock05, label: "Average Duration" },
      { icon: asset.bounceRight, label: "Average Bounce" },
    ],
  },
  {
    number: "06",
    title: "Security",
    lead: "Protecting your product, your data and your users.",
    body: "Security isn’t a checkbox at the end — it’s checked at every step. Before anything goes live we review access controls, harden the code against common attacks, encrypt sensitive data, and set up backups, so the product you launch is safe for your customers and dependable for your business.",
    icon: asset.shieldCheck,
    topIcon: asset.shieldUser,
    tint: "rgba(0, 111, 247, 0.54)",
    badge: "linear-gradient(to bottom, #0b3b6f, #0f9aa8)",
    accent: "#0f766e",
    iconFilter:
      "brightness(0) saturate(100%) invert(23%) sepia(70%) saturate(3446%) hue-rotate(163deg) brightness(83%) contrast(88%)",
    features: [
      { icon: asset.shieldUser, label: "Access Control" },
      { icon: asset.encrypt, label: "Data Encryption" },
      { icon: asset.shieldAlert, label: "Vulnerability Checks" },
      { icon: asset.database, label: "Secure Backups" },
    ],
  },
  {
    number: "07",
    title: "Launch & Support",
    lead: "Creating a strategic roadmap for project success.",
    body: "Launch is a milestone, not a finish line. This phase covers getting the product live safely and making sure your team isn’t left holding something they don’t know how to run.",
    icon: asset.startUp01,
    tint: "rgba(0, 111, 247, 0.54)",
    badge: "linear-gradient(to bottom, #02a6dc, #1dd399)",
    accent: "#02a6dc",
    iconFilter:
      "brightness(0) saturate(100%) invert(53%) sepia(72%) saturate(464%) hue-rotate(124deg) brightness(91%) contrast(92%)",
    features: [
      { icon: asset.cloudUpload, label: "Product Launch" },
      { icon: asset.quiz03, label: "Quality Checks" },
      { icon: asset.chartUp, label: "Monitor Performance" },
      { icon: asset.headset, label: "Ongoing Support" },
    ],
  },
];

function FlowConnector({ progress, opacity = 1, height = 16, accent }) {
  const clamped = Math.min(1, Math.max(0, progress));
  const y2 = height - 4;
  return (
    <svg
      viewBox={`0 0 14 ${height}`}
      style={{ width: 14, height, opacity }}
      className={styles.flowLineSvg}
      aria-hidden="true"
    >
      <circle
        cx="7"
        cy="2.5"
        r="2.2"
        fill={accent}
        opacity={clamped > 0.02 ? 1 : 0}
      />
      <line
        x1="7"
        y1="4"
        x2="7"
        y2={y2}
        stroke={accent}
        strokeWidth="1.4"
        pathLength="100"
        strokeDasharray="100 105"
        strokeDashoffset={100 * (1 - clamped)}
        opacity={clamped > 0.01 ? 1 : 0}
      />
      <path
        d={`M 4.5 ${y2 - 1} L 7 ${height - 0.5} L 9.5 ${y2 - 1} z`}
        fill={accent}
        opacity={clamped >= 0.9 ? 1 : 0}
      />
    </svg>
  );
}

function PhaseVisual({ phase }) {
  const [primary, ...branches] = phase.features;
  const wrapRef = useRef(null);
  const [state, setState] = useState(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { p: reduced ? 1 : 0, opacity: 1, fading: false };
  });

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let frame = null;
    let inView = false;
    const drawMs = 2400;
    const holdMs = 800;
    const fadeMs = 450;
    const cycleMs = drawMs + holdMs + fadeMs;
    const start = performance.now();

    const tick = (now) => {
      if (!inView) {
        frame = null;
        return;
      }
      const elapsed = (now - start) % cycleMs;
      if (elapsed < drawMs) {
        setState({ p: elapsed / drawMs, opacity: 1, fading: false });
      } else if (elapsed < drawMs + holdMs) {
        setState({ p: 1, opacity: 1, fading: false });
      } else {
        const fadeProgress = (elapsed - drawMs - holdMs) / fadeMs;
        setState({
          p: 1,
          opacity: Math.max(0, 1 - fadeProgress),
          fading: true,
        });
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && frame === null) {
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  const branchXs = [55, 172, 289];
  const branchPaths = [
    "M159 3 V11 Q159 17 153 17 H61 Q55 17 55 23 V26",
    "M172 3 V26",
    "M185 3 V11 Q185 17 191 17 H283 Q289 17 289 23 V26",
  ];
  const seg = (from, to) =>
    Math.min(1, Math.max(0, (state.p - from) / (to - from)));
  const activeAt = (from, to) =>
    !state.fading && state.p >= from && state.p <= to;
  const branchProgress = seg(0.42, 0.7);
  const subLineProgress = seg(0.72, 0.94);

  return (
    <div
      ref={wrapRef}
      className={styles.visual}
      style={{
        "--phase-accent": phase.accent,
        backgroundImage: `linear-gradient(135deg, rgba(255, 255, 255, 0) 0%, ${phase.tint} 100%)`,
      }}
    >
      <div className={styles.visualCard}>
        <div className={styles.flowTree}>
          <span
            className={cx(
              styles.visualIcon,
              styles.flowNode,
              activeAt(0, 0.16) && styles.flowNodeActive,
            )}
            style={{ backgroundImage: phase.badge }}
          >
            <img src={phase.topIcon ?? phase.icon} alt="" />
          </span>

          <FlowConnector
            progress={seg(0.04, 0.22)}
            opacity={state.opacity}
            height={18}
            accent={phase.accent}
          />

          <span
            className={cx(
              styles.flowPill,
              styles.flowNode,
              activeAt(0.18, 0.36) && styles.flowNodeActive,
            )}
          >
            {primary.label}
          </span>

          <FlowConnector
            progress={seg(0.24, 0.42)}
            opacity={state.opacity}
            height={18}
            accent={phase.accent}
          />

          <span
            className={cx(
              styles.flowIconBox,
              styles.flowNode,
              activeAt(0.36, 0.52) && styles.flowNodeActive,
            )}
          >
            <img
              src={primary.icon}
              alt=""
              style={phase.iconFilter ? { filter: phase.iconFilter } : undefined}
            />
          </span>

          <svg
            viewBox="0 0 344 30"
            style={{ opacity: state.opacity }}
            className={styles.flowBranchesSvg}
            aria-hidden="true"
          >
            {[159, 172, 185].map((cxPos) => (
              <circle
                key={cxPos}
                cx={cxPos}
                cy="3"
                r="2.2"
                fill={phase.accent}
                opacity={branchProgress > 0.02 ? 1 : 0}
              />
            ))}
            {branchPaths.map((d, idx) => (
              <g key={d}>
                <path
                  d={d}
                  pathLength="100"
                  fill="none"
                  stroke={phase.accent}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeDasharray="100 105"
                  strokeDashoffset={100 * (1 - branchProgress)}
                  opacity={branchProgress > 0.01 ? 1 : 0}
                />
                <path
                  d={`M ${branchXs[idx] - 2.5} 25 L ${branchXs[idx]} 29.5 L ${branchXs[idx] + 2.5} 25 z`}
                  fill={phase.accent}
                  opacity={branchProgress >= 0.9 ? 1 : 0}
                />
              </g>
            ))}
          </svg>

          <ul className={styles.flowBranchGrid}>
            {branches.map((feature) => (
              <li key={feature.label} className={styles.flowBranchItem}>
                <span
                  className={cx(
                    styles.flowPill,
                    styles.flowNode,
                    activeAt(0.64, 0.84) && styles.flowNodeActive,
                  )}
                >
                  {feature.label}
                </span>
                <FlowConnector
                  progress={subLineProgress}
                  opacity={state.opacity}
                  height={16}
                  accent={phase.accent}
                />
                <span
                  className={cx(
                    styles.flowIconBox,
                    styles.flowNode,
                    activeAt(0.86, 1) && styles.flowNodeActive,
                  )}
                >
                  <img
                    src={feature.icon}
                    alt=""
                    style={
                      phase.iconFilter ? { filter: phase.iconFilter } : undefined
                    }
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function WorkFlowPage() {
  const { openScheduleCall } = useScheduleCall();
  const { openModal } = useStartProject();

  usePageMeta(
    "Our Work Flow",
    "A seamless journey from idea to execution, powered by human-centered thinking, creative excellence, and a commitment to lasting digital impact.",
  );

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.heroInner}>
          <div className={styles.copy}>
            <HeroPill>Our Work Flow</HeroPill>
            <div className={styles.block}>
              <div className={styles.headings}>
                <h1 className={styles.title}>
                  From First Thought to{" "}
                  <span className={styles.accent}>Lasting Impact</span>
                </h1>
                <p className={styles.subtitle}>
                  A seamless journey from idea to execution, powered by
                  human-centered thinking, creative excellence, and a commitment
                  to lasting digital impact.
                </p>
              </div>
              <div className={styles.actions}>
                <PrimaryButton onClick={openModal}>Start a Project</PrimaryButton>
                <SecondaryButton onClick={openScheduleCall}>
                  Get Free Consultation
                </SecondaryButton>
              </div>
            </div>
          </div>

          <OrbitDiagram />
        </Container>
      </section>

      <section className={styles.phasesSection}>
        <Container className={styles.phasesInner}>
          <SectionHeading
            title="Our Workflow, Your Success"
            subtitle="From discovery to launch and beyond, we turn ideas into digital experiences."
            className={styles.phasesHeading}
          />

          <ol className={styles.phases}>
            {phases.map((phase, index) => (
              <li
                key={phase.number}
                className={cx(
                  styles.phase,
                  index % 2 === 1 && styles.phaseReverse,
                )}
              >
                <PhaseVisual phase={phase} />

                <div className={styles.phaseText}>
                  <div className={styles.phaseHead}>
                    <span className={styles.phaseHeadIcon}>
                      <img
                        src={phase.icon}
                        alt=""
                        style={
                          phase.iconFilter
                            ? { filter: phase.iconFilter }
                            : undefined
                        }
                      />
                    </span>
                    <div>
                      <h3 className={styles.phaseTitle}>
                        {phase.number}. {phase.title}
                      </h3>
                      <p className={styles.phaseLead}>{phase.lead}</p>
                    </div>
                  </div>
                  <p className={styles.phaseBody}>{phase.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaPanel
        title="Your Next Digital Move Starts Here."
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
      />
    </>
  );
}
