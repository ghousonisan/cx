import { useEffect, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";

import { asset } from "@/lib/assets";
import { cx } from "@/lib/cx";
import { serviceContent, serviceFaqs } from "@/lib/services-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { useStartProject } from "@/lib/start-project";
import { Container, PrimaryButton, SectionHeading } from "@/components/ui";
import { BenefitCards } from "@/components/benefit-cards";
import { CtaPanel } from "@/components/cta-panel";
import { Faq } from "@/components/faq";
import styles from "./services.module.css";

// Page scroll needed to slide the cards one pixel. 1.5 means the cards move at
// two thirds of the page's speed while the section is pinned.
const WORKFLOW_SCROLL_RATIO = 1.5;

const WORKFLOW_PINNED =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/**
 * "Our ... Work Flow". On desktop the section pins under the header: the
 * heading block stays fixed while page scroll rolls the cards up through a
 * window about two rows tall, until the last card has fully passed out of the
 * top; then the page carries on. Below 1024px, or with reduced motion, it is a
 * plain static layout and none of this runs.
 */
function WorkflowSection({ workflow }) {
  const sectionRef = useRef(null);
  const windowRef = useRef(null);
  const listRef = useRef(null);
  const [edges, setEdges] = useState({ top: false, bottom: false });

  useEffect(() => {
    const section = sectionRef.current;
    const view = windowRef.current;
    const list = listRef.current;
    if (!section || !view || !list) return undefined;

    const query = window.matchMedia(WORKFLOW_PINNED);
    let frame = 0;
    let listHeight = 0;
    let viewHeight = 0;
    let travel = 0;
    let extra = 0;

    const setEdgesIfChanged = (next) =>
      setEdges((prev) =>
        prev.top === next.top && prev.bottom === next.bottom ? prev : next,
      );

    const render = () => {
      frame = 0;
      if (!query.matches || extra <= 0) {
        list.style.transform = "";
        setEdgesIfChanged({ top: false, bottom: false });
        return;
      }
      const headerHeight =
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            "--header-h",
          ),
        ) || 0;
      const scrolled = headerHeight - section.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, scrolled / extra));
      const moved = progress * travel;
      list.style.transform = `translate3d(0, ${-moved}px, 0)`;
      setEdgesIfChanged({
        // Rows have gone past the top edge / rows are still below the bottom.
        top: moved > 1,
        bottom: listHeight - moved > viewHeight + 1,
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const measure = () => {
      listHeight = list.offsetHeight;
      viewHeight = view.clientHeight;
      if (query.matches) {
        // The whole stack rolls through: the last card's bottom ends at the
        // window's top edge.
        travel = listHeight;
        extra = travel * WORKFLOW_SCROLL_RATIO;
      } else {
        travel = 0;
        extra = 0;
      }
      section.style.setProperty("--wf-extra", `${extra}px`);
      schedule();
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    query.addEventListener("change", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    observer.observe(view);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      query.removeEventListener("change", measure);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.workflow}
      style={{
        background: workflow.background ?? "#fbfbfb",
        "--wf-copy": workflow.copyWidth ?? 468,
        "--wf-col2": workflow.secondColumnWidth ?? 332,
      }}
    >
      <div className={styles.workflowPin}>
        <Container className={styles.workflowContainer}>
          <div className={styles.workflowInner}>
            <div className={styles.workflowCopy}>
              <h2 className={styles.workflowTitle}>{workflow.title}</h2>
              <p className={styles.workflowSubtitle}>{workflow.subtitle}</p>
            </div>

            <div
              ref={windowRef}
              className={cx(
                styles.workflowWindow,
                edges.top && styles.fadeTop,
                edges.bottom && styles.fadeBottom,
              )}
            >
              <ol ref={listRef} className={styles.workflowSteps}>
                {workflow.steps.map((step) => (
                  <li
                    key={step.number}
                    className={styles.workflowStep}
                    style={step.width ? { "--step-w": step.width } : undefined}
                  >
                    <span className={styles.workflowNumber}>{step.number}</span>
                    <h3 className={styles.workflowStepTitle}>{step.title}</h3>
                    <p
                      className={styles.workflowStepBody}
                      style={
                        step.bodyWeight
                          ? { fontWeight: step.bodyWeight }
                          : undefined
                      }
                    >
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

/** One tool tile. Miro, Sketch and Procreate also animate their own artwork. */
function ToolTile({ tool, index }) {
  let art = <img src={tool.icon} alt={tool.label} />;
  if (tool.label === "Miro") {
    art = (
      <span className={styles.logoIcon} role="img" aria-label="Miro">
        <img src={asset.miroToolBase} alt="" className={styles.miroBase} />
        <img src={asset.miroToolMark} alt="" className={styles.miroMark} />
      </span>
    );
  } else if (tool.label === "Sketch") {
    art = <img src={tool.icon} alt="Sketch" className={styles.sketchGem} />;
  } else if (tool.label === "Procreate") {
    art = <img src={tool.icon} alt="Procreate" className={styles.procreateIcon} />;
  }
  return (
    <li
      className={cx(styles.logo, tool.bare && styles.logoBare)}
      style={{ "--i": index }}
    >
      {art}
    </li>
  );
}

function ToolRow({ tools, start, second }) {
  return (
    <ul className={cx(styles.logos, second && styles.logosSecond)}>
      {tools.map((tool, k) => (
        <ToolTile key={tool.label} tool={tool} index={start + k} />
      ))}
    </ul>
  );
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { openModal } = useStartProject();
  const content = serviceContent[slug];

  usePageMeta(content?.eyebrow, content?.intro);

  if (!content) return <Navigate to="/services" replace />;

  const { hero } = content;
  const tools = content.techStack.logos;
  // The eyebrow text is filled with a gradient or an exported gradient image.
  const pillTextStyle = {
    backgroundImage: hero.accent.textImage
      ? `url("${hero.accent.textImage}")`
      : hero.accent.text,
  };

  return (
    <>
      <section
        className={styles.detailHero}
        style={{ "--hero-pattern": `url("${asset.serviceHeroPattern}")` }}
      >
        <Container className={styles.detailHeroInner}>
          <div
            className={styles.detailCopy}
            style={{ "--copy-design": hero.copyWidth }}
          >
            <div className={styles.detailCopyBody}>
              <span
                className={styles.detailPill}
                style={{ borderColor: hero.accent.border }}
              >
                <span className={styles.detailPillText} style={pillTextStyle}>
                  {content.eyebrow}
                </span>
              </span>

              <div className={styles.detailStack}>
                <div className={styles.detailText}>
                  <h1 className={styles.detailTitle}>
                    {content.headline}
                    {content.headlineAccent ? (
                      <>
                        {" "}
                        <span
                          className={styles.detailAccent}
                          style={
                            hero.headlineGradient
                              ? { backgroundImage: hero.headlineGradient }
                              : undefined
                          }
                        >
                          {content.headlineAccent}
                        </span>
                      </>
                    ) : null}
                  </h1>
                  <p className={styles.detailIntro}>{content.intro}</p>
                </div>
                <PrimaryButton onClick={openModal} className={styles.heroCta}>
                  Start a Project
                </PrimaryButton>
              </div>
            </div>
          </div>

          <div className={styles.detailVisual}>
            <div className={styles.frame}>
              <div
                className={cx(
                  styles.frameMedia,
                  hero.mirror !== false && styles.frameMediaMirrored,
                )}
              >
                <img
                  src={hero.photo}
                  alt=""
                  className={cx(
                    styles.frameImg,
                    !hero.crop && styles.frameImgCover,
                  )}
                  style={hero.crop}
                />
              </div>
              <div aria-hidden className={styles.frameFade} />

              <figure
                className={styles.chat}
                style={{ "--chat-top": hero.chatTop ?? 231 }}
              >
                <div className={styles.chatTab}>
                  <span className={styles.chatTabIcon}>
                    <img src={asset.chat} alt="" />
                  </span>
                </div>
                <figcaption className={styles.chatCard}>
                  <span className={styles.chatText}>
                    <span
                      className={styles.chatTitle}
                      style={{
                        backgroundImage: `url("${asset.ourNewCampaignsWentLive}")`,
                      }}
                    >
                      {hero.quoteTitle}
                    </span>
                    <span className={styles.chatBody}>{hero.quoteBody}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={cx(styles.stack, styles.impactStack)}>
          <SectionHeading
            title={content.impact.title}
            subtitle={content.impact.subtitle}
            className={styles.impactHeading}
          />
          <dl className={styles.metrics}>
            {content.impact.metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <dt className="srOnly">{metric.label}</dt>
                <dd className={styles.metric}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <WorkflowSection workflow={content.workflow} />

      <section className={styles.techStack}>
        <Container className={styles.techInner}>
          <div className={styles.techHeading}>
            <h2 className={styles.techTitle}>Our Tech Stack</h2>
            <p className={styles.techSubtitle}>{content.techStack.subtitle}</p>
          </div>
          <div className={styles.techRows}>
            <ToolRow tools={tools.slice(0, 5)} start={0} />
            {tools.length > 5 ? (
              <ToolRow tools={tools.slice(5)} start={5} second />
            ) : null}
          </div>
        </Container>
      </section>

      <section
        className={styles.benefitsSection}
        style={{ "--benefit-pattern": `url("${asset.benefitPattern}")` }}
      >
        <Container className={styles.benefitsInner}>
          <BenefitCards
            title={content.benefits.title}
            subtitle={content.benefits.subtitle}
            items={content.benefits.items}
            slug={slug}
          />
        </Container>
      </section>

      <section className={styles.faqSection}>
        <Container className={styles.faqInner}>
          <div className={styles.faqHeading}>
            <h2 className={styles.faqTitle}>Got Questions? We’re Here to Help</h2>
            <p className={styles.faqSubtitle}>
              Get the clarity you need about our CX services, solutions, and
              process.
            </p>
          </div>
          <Faq items={serviceFaqs} />
        </Container>
      </section>

      <CtaPanel compact title={content.cta.title} body={content.cta.body} />
    </>
  );
}
