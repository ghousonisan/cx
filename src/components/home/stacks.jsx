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
  { src: asset.elbowAnthropicWindsurf, left: 99.99, top: 43.3, w: 59.05, h: 25.98 },
  { src: asset.elbowAnthropicWindsurf1, left: 161, top: 43.3, w: 58.26, h: 25.98, flip: true },
  { src: asset.elbowAnthropicWindsurf2, left: 33.85, top: 125.97, w: 63.77, h: 25.98 },
  { src: asset.elbowAnthropicWindsurf1, left: 99.99, top: 125.97, w: 58.26, h: 25.98, flip: true },
  { src: asset.elbowAnthropicWindsurf3, left: 166.9, top: 125.97, w: 53.54, h: 25.98 },
  { src: asset.elbowAnthropicWindsurf4, left: 222.01, top: 125.97, w: 66.13, h: 25.59, flip: true },
  { src: asset.elbowWindsurfCube, left: 33.07, top: 218.87, w: 60.23, h: 25.98 },
  { src: asset.elbowWindsurfCube1, left: 227.53, top: 218.87, w: 59.83, h: 25.98, flip: true },
  { src: asset.elbowCenterCube, left: 97.23, top: 221.23, w: 64.16, h: 23.23 },
  { src: asset.elbowCenterCube1, left: 161, top: 221.23, w: 64.16, h: 23.23, flip: true },
  { src: asset.elbowCubeBrain, left: 96.05, top: 296.02, w: 62.98, h: 23.62 },
  { src: asset.elbowCubeBrain1, left: 161, top: 296.02, w: 62.98, h: 23.62, flip: true },
];

function AiNode({ icon, label, size = 59, framed = true }) {
  if (!framed) {
    return (
      <span
        className={styles.aiNodePlain}
        style={{ width: size, height: size }}
      >
        <img src={icon} alt={label} />
      </span>
    );
  }

  return (
    <span
      className={styles.aiNodeFramed}
      style={{ width: size, height: size }}
    >
      <img src={icon} alt={label} width={size - 12} height={size - 12} />
    </span>
  );
}

export function AiStack() {
  return (
    <section className={styles.aiSection}>
      <Container className={styles.aiInner}>
        <SectionHeading
          eyebrow={<EyebrowPill>AI Stack</EyebrowPill>}
          title="AI Tools That Makes our Work flow Easier"
          subtitle="Powered by modern technologies, creative tools, and development frameworks that turn ambitious ideas into reality."
          className={styles.aiHeading}
        />

        <div className={styles.aiDiagram}>
          <span aria-hidden className={styles.aiLines}>
            {aiLines.map((line, index) => (
              <span
                key={index}
                className={cx(styles.aiLine, line.flip && styles.aiLineFlip)}
                style={{
                  left: line.left,
                  top: line.top,
                  width: line.w,
                  height: line.h,
                }}
              >
                <img src={line.src} alt="" />
              </span>
            ))}
          </span>

          <span className={styles.aiRoot}>
            <img src={asset.openai1} alt="OpenAI" />
          </span>

          <div className={styles.aiRowWide}>
            <AiNode icon={asset.component11} label="Claude" framed={false} />
            <AiNode icon={asset.group1} label="Anthropic" />
          </div>

          <div className={styles.aiRow}>
            <AiNode icon={asset.frame1295} label="Windsurf" framed={false} />
            <AiNode icon={asset.frame1293} label="Cursor" framed={false} />
          </div>

          <div className={styles.aiRow}>
            <AiNode icon={asset.openai2} label="OpenAI" framed={false} />
            <AiNode icon={asset.cursor11} label="Cursor" framed={false} />
          </div>

          <div className={styles.aiRow}>
            <AiNode icon={asset.component12} label="Gemini" framed={false} />
            <AiNode icon={asset.ideogram1} label="Ideogram" framed={false} />
          </div>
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
            eyebrow={<EyebrowPill tone="white">Tech Stack</EyebrowPill>}
            title="The Technology Behind the Experience"
            subtitle="Powered by modern technologies, creative tools, and development frameworks that turn ambitious ideas into reality."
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
      title="Your Next Digital Move Starts Here."
      body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
    />
  );
}
