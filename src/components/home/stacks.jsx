import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { Container, EyebrowPill, SectionHeading } from "../ui";
import { Marquee } from "../marquee";
import { CtaPanel } from "../cta-panel";
import styles from "./stacks.module.css";

/* ------------------------------------------------------------------ *
 * AI Stack — the node diagram of AI tools the team works with.
 * ------------------------------------------------------------------ */

const aiLines = [
  // Stage 0: OpenAI (top) -> Anthropic & Meta (row 2)
  {
    src: asset.elbowAnthropicWindsurf,
    stage: 0,
    left: 99.99,
    top: 43.3,
    w: 59.05,
    h: 25.98,
    vbw: 59.8337,
    vbh: 25.9804,
    d: "M59.4401 0C59.4401 7.94691 52.9978 14.3892 45.0509 14.3892H11.9849C5.58322 14.3892 0.393643 19.5788 0.393643 25.9804",
  },
  {
    src: asset.elbowAnthropicWindsurf1,
    stage: 0,
    left: 161,
    top: 43.3,
    w: 58.26,
    h: 25.98,
    vbw: 59.0465,
    vbh: 25.9804,
    d: "M58.6528 0C58.6528 7.94691 52.2106 14.3892 44.2636 14.3892H11.9849C5.58323 14.3892 0.393643 19.5788 0.393643 25.9804",
    flip: true,
  },
  // Stage 1: Anthropic & Meta (row 2) -> Perplexity, Claude & Midjourney (row 3)
  {
    src: asset.elbowAnthropicWindsurf2,
    stage: 1,
    left: 33.85,
    top: 125.97,
    w: 63.77,
    h: 25.98,
    vbw: 64.5575,
    vbh: 25.9804,
    d: "M64.1638 0C64.1638 7.94691 57.7216 14.3892 49.7747 14.3892H11.9849C5.58324 14.3892 0.393643 19.5788 0.393643 25.9804",
  },
  {
    src: asset.elbowAnthropicWindsurf1,
    stage: 1,
    left: 99.99,
    top: 125.97,
    w: 58.26,
    h: 25.98,
    vbw: 59.0465,
    vbh: 25.9804,
    d: "M58.6528 0C58.6528 7.94691 52.2106 14.3892 44.2636 14.3892H11.9849C5.58323 14.3892 0.393643 19.5788 0.393643 25.9804",
    flip: true,
  },
  {
    src: asset.elbowAnthropicWindsurf3,
    stage: 1,
    left: 166.9,
    top: 125.97,
    w: 53.54,
    h: 25.98,
    vbw: 54.3227,
    vbh: 25.9804,
    d: "M53.9291 0C53.9291 7.94691 47.4869 14.3892 39.5399 14.3892H11.9849C5.58325 14.3892 0.393643 19.5788 0.393643 25.9804",
  },
  {
    src: asset.elbowAnthropicWindsurf4,
    stage: 1,
    left: 222.01,
    top: 125.97,
    w: 66.13,
    h: 25.59,
    vbw: 66.9193,
    vbh: 25.5868,
    d: "M66.5257 0C66.5257 7.82651 60.181 14.1711 52.3545 14.1711H11.8093C5.5046 14.1711 0.393643 19.2821 0.393643 25.5868",
    flip: true,
  },
  // Stage 2: Perplexity, Claude & Midjourney (row 3) -> Cursor & Gemini (row 4)
  {
    src: asset.elbowWindsurfCube,
    stage: 2,
    left: 33.07,
    top: 218.87,
    w: 60.23,
    h: 25.98,
    vbw: 61.0147,
    vbh: 25.9804,
    d: "M0.393643 0C0.393643 7.3917 6.3858 13.3839 13.7775 13.3839H48.0245C54.9814 13.3839 60.621 19.0235 60.621 25.9804",
  },
  {
    src: asset.elbowWindsurfCube1,
    stage: 2,
    left: 227.53,
    top: 218.87,
    w: 59.83,
    h: 25.98,
    vbw: 60.621,
    vbh: 25.9804,
    d: "M0.393643 0C0.393643 7.3917 6.3858 13.3839 13.7775 13.3839H47.6308C54.5877 13.3839 60.2274 19.0235 60.2274 25.9804",
    flip: true,
  },
  {
    src: asset.elbowCenterCube,
    stage: 2,
    left: 97.23,
    top: 221.23,
    w: 64.16,
    h: 23.23,
    vbw: 64.1839,
    vbh: 23.2456,
    d: "M63.7902 0C63.7902 4.56547 60.0892 8.2665 55.5237 8.2665H14.6056C6.46332 8.2665 -0.014243 15.094 0.413703 23.2249",
  },
  {
    src: asset.elbowCenterCube1,
    stage: 2,
    left: 161,
    top: 221.23,
    w: 64.16,
    h: 23.23,
    vbw: 64.1839,
    vbh: 23.2456,
    d: "M63.7902 0C63.7902 4.56547 60.0892 8.2665 55.5237 8.2665H14.6056C6.46332 8.2665 -0.014243 15.094 0.413703 23.2249",
    flip: true,
  },
  // Stage 3: Cursor & Gemini (row 4) -> AI Brain (row 5)
  {
    src: asset.elbowCubeBrain,
    stage: 3,
    left: 96.05,
    top: 296.02,
    w: 62.98,
    h: 23.62,
    vbw: 63.7702,
    vbh: 23.6186,
    d: "M0.393643 0C0.393643 7.3917 6.3858 13.3839 13.7775 13.3839H53.1418C58.7943 13.3839 63.3765 17.9661 63.3765 23.6186",
  },
  {
    src: asset.elbowCubeBrain1,
    stage: 3,
    left: 161,
    top: 296.02,
    w: 62.98,
    h: 23.62,
    vbw: 63.7702,
    vbh: 23.6186,
    d: "M0.393643 0C0.393643 7.3917 6.3858 13.3839 13.7775 13.3839H53.1418C58.7943 13.3839 63.3765 17.9661 63.3765 23.6186",
    flip: true,
  },
];

function AiFlowLine({ line, index }) {
  const gradientId = `ai-flow-grad-${index}`;

  return (
    <span
      className={cx(styles.aiLine, line.flip && styles.aiLineFlip)}
      style={{
        left: line.left,
        top: line.top,
        width: line.w,
        height: line.h,
      }}
    >
      <img src={line.src} alt="" className={styles.aiLineBase} />
      <svg
        className={styles.aiFlowSvg}
        viewBox={`0 0 ${line.vbw} ${line.vbh}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#137F5D" />
            <stop offset="100%" stopColor="#8FDA57" />
          </linearGradient>
        </defs>
        <path
          className={styles.aiFlowPath}
          d={line.d}
          pathLength="1"
          stroke={`url(#${gradientId})`}
          style={{ animationDelay: `${line.stage * 0.5}s` }}
        />
      </svg>
    </span>
  );
}

function AiNode({ icon, label, size = 59, cardArtSize, iconSize }) {
  // Some Figma exports (Anthropic, Gemini) already include the white card and
  // drop-shadow padding inside their SVG viewBox. Render those at cardArtSize
  // centered inside the exact layout box so rows align with the connector lines.
  if (cardArtSize) {
    return (
      <span
        className={styles.aiNodeBaked}
        style={{ width: size, height: size }}
      >
        <img
          src={icon}
          alt={label}
          style={{ width: cardArtSize, height: cardArtSize }}
        />
      </span>
    );
  }

  const innerSize = iconSize ?? size - 14;

  return (
    <span
      className={styles.aiNodeFramed}
      style={{ width: size, height: size }}
    >
      <img src={icon} alt={label} width={innerSize} height={innerSize} />
    </span>
  );
}

export function AiStack() {
  return (
    <section className={styles.aiSection}>
      <Container className={styles.aiInner}>
        <SectionHeading
          eyebrow={<EyebrowPill>AI Tools</EyebrowPill>}
          title="How we use AI in our work"
          subtitle="We use AI to explore ideas, draft options and support repetitive tasks. Our team reviews the work before it becomes part of a client deliverable."
          className={styles.aiHeading}
        />

        <div className={styles.aiDiagram}>
          <span aria-hidden className={styles.aiLines}>
            {aiLines.map((line, index) => (
              <AiFlowLine key={index} line={line} index={index} />
            ))}
          </span>

          <span className={styles.aiRoot}>
            <img src={asset.openai1} alt="OpenAI" />
          </span>

          <div className={styles.aiRowWide}>
            <AiNode
              icon={asset.component11}
              label="Anthropic"
              size={59}
              cardArtSize={73.29}
            />
            <AiNode icon={asset.group1} label="Meta" size={59} iconSize={46} />
          </div>

          <div className={styles.aiRowThird}>
            <AiNode
              icon={asset.frame1295}
              label="Perplexity"
              size={67}
              iconSize={48}
            />
            <AiNode
              icon={asset.frame1293}
              label="Claude"
              size={72}
              iconSize={55}
            />
            <AiNode
              icon={asset.openai2}
              label="Midjourney"
              size={67}
              iconSize={50}
            />
          </div>

          <div className={styles.aiRowFourth}>
            <AiNode
              icon={asset.cursor11}
              label="Cursor"
              size={51.17}
              iconSize={37.68}
            />
            <AiNode
              icon={asset.component12}
              label="Gemini"
              size={51.17}
              cardArtSize={63.52}
            />
          </div>

          <AiNode
            icon={asset.ideogram1}
            label="AI Brain"
            size={43.3}
            iconSize={30.64}
          />
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Tech Stack — orange gradient panel with the scrolling logo row.
 * ------------------------------------------------------------------ */

const techLogos = [
  { icon: asset.shopifyLogomark, label: "Shopify" },
  { icon: asset.metaAdsManagerIcon, label: "Meta Ads Manager" },
  { icon: asset.figmaLogomark, label: "Figma" },
  { icon: asset.gitLogomark, label: "Git" },
  { icon: asset.ahref, label: "Ahrefs" },
  { icon: asset.dockerLogomark, label: "Docker" },
  { icon: asset.semrushLogomark, label: "Semrush" },
  { icon: asset.bufferLogomark, label: "Buffer" },
  { icon: asset.googleAnalyticsLogomark, label: "Google Analytics" },
  { icon: asset.googleAds, label: "Google Ads" },
  { icon: asset.wooCommerceLogomark, label: "WooCommerce" },
  { icon: asset.miroLogomark, label: "Miro" },
  { icon: asset.group, label: "React" },
  { icon: asset.appsCodingHtml5, label: "HTML5" },
  { icon: asset.appsCodingCss3, label: "CSS3" },
  { icon: asset.appsCodingJs, label: "JavaScript" },
  { icon: asset.illustrator, label: "Illustrator" },
  { icon: asset.photoshop, label: "Photoshop" },
];

export function TechStack() {
  return (
    <section className={styles.techSection}>
      <Container>
        <div className={styles.techPanel}>
          <SectionHeading
            eyebrow={<EyebrowPill tone="white">Technology</EyebrowPill>}
            title="The tools behind your project"
            subtitle="We choose design, development and marketing tools based on what your project needs and how your team will manage it after launch."
            tone="invert"
            className={styles.techHeading}
          />

          <Marquee duration={32} gap={27} className={styles.techMarquee}>
            {techLogos.map((logo) => (
              <span key={logo.label} className={styles.techLogo}>
                <img src={logo.icon} alt={logo.label} />
              </span>
            ))}
          </Marquee>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Closing CTA — navy gradient panel above the footer.
 * ------------------------------------------------------------------ */

export function ClosingCta() {
  return (
    <CtaPanel
      compact
      title="Tell us what you want to build"
      body="Share what you’re working on and where you need help. We’ll talk through the project and suggest a practical next step."
    />
  );
}
