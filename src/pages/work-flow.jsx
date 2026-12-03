import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/use-page-meta";
import { Container, PrimaryButton, SecondaryButton, SectionHeading,  } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import { useScheduleCall } from "@/components/schedule-call";
import styles from "./work-flow.module.css";

/** The six orbit chips in the hero illustration, at their Figma positions. */
const orbit = [
  { icon: asset.squareChartGantt, label: "Plan", left: 50.89, top: 0, size: 64 },
  { icon: asset.search01, label: "Research", left: 235.89, top: 0.3, size: 64 },
  { icon: asset.paintBoard, label: "Design", left: 50.9, top: 123.74, size: 58.47 },
  { icon: asset.codeXml, label: "Code", left: 236.81, top: 123.74, size: 58.47 },
  { icon: asset.startUp01, label: "Launch", left: 51.19, top: 257.39, size: 58.47 },
  { icon: asset.shieldCheck, label: "Test", left: 235.89, top: 257.39, size: 58.47 },
];

const phases = [
  {
    number: "01",
    title: "Discovery",
    lead: "Understanding your business goals and requirements.",
    body: "This is where every assumption gets tested before anything gets built. We sit down with your team to understand the business behind the brief — not just what you want built, but why, who it’s for, and what success looks like six months after launch.",
    icon: asset.search01,
    tint: "rgba(0, 111, 247, 0.54)",
    features: [
      { icon: asset.userSearch02, label: "Research" },
      { icon: asset.progress04, label: "Competitor Analysis" },
      { icon: asset.identityCard, label: "User Persona" },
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
    tint: "rgba(233, 119, 53, 0.45)",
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
    tint: "rgba(29, 211, 153, 0.45)",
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
    icon: asset.shieldCheck,
    tint: "rgba(125, 42, 231, 0.4)",
    features: [
      { icon: asset.cursorDisabled01, label: "Misclick Rate" },
      { icon: asset.usersRound, label: "Total Testers" },
      { icon: asset.clock05, label: "Average Duration" },
      { icon: asset.bounceRight, label: "Average Bounce" },
    ],
  },
  {
    number: "06",
    title: "Launch & Support",
    lead: "Creating a strategic roadmap for project success.",
    body: "Launch is a milestone, not a finish line. This phase covers getting the product live safely and making sure your team isn’t left holding something they don’t know how to run.",
    icon: asset.startUp01,
    tint: "rgba(255, 188, 100, 0.5)",
    features: [
      { icon: asset.quiz03, label: "Quality Checks" },
      { icon: asset.cloudUpload, label: "Product Launch" },
      { icon: asset.chartUp, label: "Monitor Performance" },
      { icon: asset.headset, label: "Ongoing Support" },
    ],
  },
];

function PhaseVisual({ phase }) {
  return (
    <div
      className={styles.visual}
      style={{
        backgroundImage: `linear-gradient(-43deg, ${phase.tint} 13.55%, rgba(22, 179, 232, 0) 98.5%)`,
      }}
    >
      <div className={styles.visualCard}>
        <div className={styles.visualIconRow}>
          <span className={styles.visualIcon}>
            <img src={phase.icon} alt="" />
          </span>
        </div>
        <ul className={styles.features}>
          {phase.features.map((feature) => (
            <li key={feature.label} className={styles.feature}>
              <img src={feature.icon} alt="" />
              <span>{feature.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function WorkFlowPage() {
  const { openScheduleCall } = useScheduleCall();
  usePageMeta(
    "Our Work Flow",
    "A seamless journey from idea to execution, powered by human-centered thinking, creative excellence, and a commitment to lasting digital impact.",
  );

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.heroInner}>
          <div className={styles.copy}>
            <span className={styles.pill}>Our Work Flow</span>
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
                <PrimaryButton to="/contact">Start a Project</PrimaryButton>
                <SecondaryButton onClick={openScheduleCall}>
                  Get Free Consultation
                </SecondaryButton>
              </div>
            </div>
          </div>

          <div className={styles.orbitClip}>
            <div className={styles.orbitStage}>
              <img src={asset.line32} alt="" className={styles.orbitTrack} />
              {orbit.map((chip) => (
                <span
                  key={chip.label}
                  className={styles.orbitChip}
                  style={{
                    left: chip.left,
                    top: chip.top,
                    width: chip.size,
                    height: chip.size,
                  }}
                >
                  <img src={chip.icon} alt={chip.label} />
                </span>
              ))}
            </div>
          </div>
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
                    <img src={phase.icon} alt="" />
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
