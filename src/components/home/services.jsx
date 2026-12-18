import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import { Container, DarkButton, SectionHeading } from "../ui";
import styles from "./services.module.css";

const cards = {
  "ui-ux-and-product-design": {
    titleFill: { image: asset.uiUxAndProductDesign },
    tint: "#fef2e2",
    accent: "#e97735",
    pattern: asset.servicePatternUiux,
    patternBlend: "multiply",
    tools: [
      { icon: asset.figmaLogomark1, label: "Figma" },
      { icon: asset.element, label: "Miro" },
      { icon: asset.sketchLogomark, label: "Sketch" },
    ],
    photo: asset.circleFrame,
    crop: { size: "131.58% 100%", position: "50% 0%" },
    ring: asset.l1,
  },
  "custom-software-solutions": {
    titleFill: { image: asset.customSoftwareSolutions },
    tint: "#f8fef3",
    accent: "#8fda57",
    pattern: asset.servicePatternCustomSoftware,
    tools: [
      { icon: asset.appsCodingHtml6, label: "HTML5" },
      { icon: asset.appsCodingCss4, label: "CSS3" },
      { icon: asset.appsCodingJs1, label: "JavaScript" },
    ],
    photo: asset.circleFrame1,
    crop: { size: "177.36% 130.1%", position: "17.58% 27.36%" },
    ring: asset.l2,
  },
  "seo-and-sem": {
    titleFill: { image: asset.seoSem },
    tint: "#eaf9ff",
    accent: "#028adc",
    pattern: asset.servicePatternSeoSem,
    tools: [
      { icon: asset.semrushLogomark1, label: "Semrush" },
      { icon: asset.bufferLogomark1, label: "Buffer" },
      { icon: asset.ahref1, label: "Ahrefs" },
    ],
    photo: asset.circleFrame22,
    // The only card the design does not mirror.
    mirror: false,
    crop: { size: "217.21% 160.34%", position: "69.52% 41.76%" },
    ring: asset.l3,
  },
  "branding-and-creative-design": {
    titleFill: { image: asset.brandingAndCreativeDesign },
    tint: "#fadcfe",
    accent: "#cb55dd",
    pattern: asset.servicePatternBranding,
    tools: [
      { icon: asset.illustrator1, label: "Illustrator" },
      { icon: asset.photoshop1, label: "Photoshop" },
      { icon: asset.canvaLogomark, label: "Canva" },
    ],
    photo: asset.circleFrame32,
    crop: { size: "159.48% 117.73%", position: "47.08% 23.14%" },
    ring: asset.l4,
  },
  "web-and-app-development": {
    titleFill: {
      css: "linear-gradient(-90deg, rgb(2, 166, 220) 0%, rgb(29, 211, 153) 100%)",
    },
    tint: "#e1fff9",
    accent: "#1dd399",
    pattern: asset.servicePatternWebApp,
    tools: [
      { icon: asset.logosNextjsOriginal, label: "Next.js" },
      { icon: asset.group2, label: "React" },
      { icon: asset.codePenLogomark, label: "CodePen" },
    ],
    photo: asset.circleFrame42,
    crop: { size: "168.24% 123.41%", position: "16.39% 16.27%" },
    ring: asset.l5,
  },
  "digital-marketing": {
    titleFill: { image: asset.digitalMarketing },
    tint: "#ffdaed",
    accent: "#ff60b2",
    pattern: asset.servicePatternDigitalMarketing,
    tools: [
      { icon: asset.googleAds1, label: "Google Ads" },
      { icon: asset.googleAnalyticsLogomark1, label: "Google Analytics" },
      { icon: asset.mailchimpLogomark, label: "Mailchimp" },
    ],
    photo: asset.circleFrame52,
    crop: { size: "178.96% 132.11%", position: "48.42% 16.62%" },
    ring: asset.l6,
  },
};

export function Services() {
  const innerRef = useRef(null);
  const headingRef = useRef(null);
  const cardRefs = useRef([]);
  const [drawn, setDrawn] = useState(() => new Set());

  // Keep --services-heading-h in sync with the heading's rendered height so
  // cards pin cleanly beneath it, and size --services-tail so the heading
  // un-pins and scrolls up together with the last card instead of being covered.
  useLayoutEffect(() => {
    const innerNode = innerRef.current;
    const headingNode = headingRef.current;
    const lastCardNode = cardRefs.current[services.length - 1];
    if (!innerNode || !headingNode || !lastCardNode) return undefined;

    const updateMetrics = () => {
      const headingH = headingNode.offsetHeight;
      document.documentElement.style.setProperty(
        "--services-heading-h",
        `${headingH}px`,
      );

      const headingTop =
        parseFloat(window.getComputedStyle(headingNode).top) || 0;
      const cardTop =
        parseFloat(window.getComputedStyle(lastCardNode).top) || 0;
      const pinnedGap = Math.max(0, cardTop - (headingTop + headingH));
      const tail = pinnedGap + lastCardNode.offsetHeight;

      innerNode.style.setProperty("--services-tail", `${tail}px`);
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

  // Each card's connector line draws itself when that card reaches 50% of
  // the viewport, and resets once it leaves the viewport so it replays next time.
  useEffect(() => {
    const nodes = cardRefs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    const triggerObserver = new IntersectionObserver(
      (entries) => {
        setDrawn((current) => {
          const next = new Set(current);
          for (const entry of entries) {
            if (entry.isIntersecting) {
              next.add(Number(entry.target.dataset.cardIndex));
            }
          }
          return next.size === current.size ? current : next;
        });
      },
      { threshold: 0, rootMargin: "0px 0px -50% 0px" },
    );

    const resetObserver = new IntersectionObserver(
      (entries) => {
        setDrawn((current) => {
          const next = new Set(current);
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              next.delete(Number(entry.target.dataset.cardIndex));
            }
          }
          return next.size === current.size ? current : next;
        });
      },
      { threshold: 0, rootMargin: "0px" },
    );

    for (const node of nodes) {
      triggerObserver.observe(node);
      resetObserver.observe(node);
    }

    return () => {
      triggerObserver.disconnect();
      resetObserver.disconnect();
    };
  }, []);

  return (
    <section className={styles.section}>
      <Container ref={innerRef} className={styles.inner}>
        <div aria-hidden className={styles.headingSlot} />
        <div className={styles.headingTrack}>
          <div ref={headingRef} className={styles.heading}>
            <SectionHeading
              title="Our Services"
              subtitle="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
            />
          </div>
        </div>

        <ul className={styles.cards}>
          {services.map((service, index) => {
            const card = cards[service.slug];
            const fill = card.titleFill.image
              ? {
                  backgroundImage: `url("${card.titleFill.image}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : { backgroundImage: card.titleFill.css };

            return (
              <li
                key={service.slug}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                data-card-index={index}
                className={styles.card}
                style={{
                  // Figma stacks three fills on this frame: the tint gradient,
                  // a 10%-opacity pattern over it, and a gradient stroke that
                  // runs from grey to the card's accent.
                  backgroundImage: [
                    `url("${card.pattern}")`,
                    `linear-gradient(to right, #ffffff 34.1355%, ${card.tint} 100%)`,
                    `linear-gradient(to right, #f8f8f8 0%, ${card.accent} 100%)`,
                  ].join(", "),
                  backgroundBlendMode: card.patternBlend
                    ? `${card.patternBlend}, normal, normal`
                    : undefined,
                }}
              >
                <div className={styles.cardInner}>
                  <div className={styles.copy}>
                    <div className={styles.text}>
                      <h3 className={styles.title} style={fill}>
                        {service.title}
                      </h3>
                      <p className={styles.body}>{service.description}</p>
                    </div>
                    <DarkButton to={`/services/${service.slug}`}>
                       Explore service
                    </DarkButton>
                  </div>

                  <div className={styles.visual}>
                    <ul className={styles.tools}>
                      {card.tools.map((tool) => (
                        <li key={tool.label} className={styles.tool}>
                          <img src={tool.icon} alt={tool.label} />
                        </li>
                      ))}
                    </ul>

                    <div className={styles.photo}>
                      <span
                        aria-hidden
                        className={cx(
                          styles.media,
                          card.mirror !== false && styles.mediaMirrored,
                        )}
                        style={{
                          backgroundImage: `url("${card.photo}")`,
                          backgroundSize: card.crop.size,
                          backgroundPosition: card.crop.position,
                        }}
                      />
                      <span aria-hidden className={styles.ringWrap}>
                        <img
                          src={card.ring}
                          alt=""
                          className={cx(
                            styles.ring,
                            drawn.has(index) && styles.ringIn,
                          )}
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
