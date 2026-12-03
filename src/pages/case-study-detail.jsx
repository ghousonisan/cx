import { useEffect, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { cx } from "@/lib/cx";

import { asset } from "@/lib/assets";
import { caseStudyBySlug, metaIcons } from "@/lib/case-studies-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { Container, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import styles from "./case-studies.module.css";

const challengeIcons = [
  asset.userAdd01,
  asset.thumbsDown,
  asset.location01,
  asset.deliveryTruck01,
  asset.messageQuestion,
];

const approachIcons = [
  asset.search01,
  asset.flowchart02,
  asset.paintBoard,
  asset.computerPhoneSync,
  asset.usersRound,
  asset.clock05,
];

const integerFormatter = new Intl.NumberFormat("en-US");

function formatAnimatedMetric(value, progress) {
  if (progress >= 1 || /^\d+\/\d+$/.test(value)) return value;

  const timeMatch = value.match(/^(\d+)m\s+(\d+)s$/);
  if (timeMatch) {
    const totalSeconds = Number(timeMatch[1]) * 60 + Number(timeMatch[2]);
    const currentSeconds = Math.round(totalSeconds * progress);
    return `${Math.floor(currentSeconds / 60)}m ${currentSeconds % 60}s`;
  }

  const match = value.match(/^([^\d-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return value;

  const [, prefix, rawNum, suffix] = match;
  const cleanNum = rawNum.replace(/,/g, "");
  const target = Number(cleanNum);
  const decimals = cleanNum.includes(".") ? cleanNum.split(".")[1].length : 0;
  const current = target * progress;

  let formatted;
  if (decimals > 0) {
    formatted = current.toFixed(decimals);
  } else {
    const rounded = Math.round(current);
    formatted = rawNum.includes(",")
      ? integerFormatter.format(rounded)
      : String(rounded);
  }

  return `${prefix}${formatted}${suffix}`;
}

function CountUpValue({ value, duration = 1500 }) {
  const spanRef = useRef(null);
  const [progress, setProgress] = useState(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return reduced ? 1 : 0;
  });

  useEffect(() => {
    const el = spanRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let frame = null;
    let started = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        const startTime = performance.now();

        const tick = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - (1 - t) ** 3;
          setProgress(eased);
          if (t < 1) {
            frame = requestAnimationFrame(tick);
          }
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [duration]);

  return <span ref={spanRef}>{formatAnimatedMetric(value, progress)}</span>;
}

function useRevealOnView(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function ProseSection({ title, paragraphs }) {
  const [cardRef, visible] = useRevealOnView(0.2);

  return (
    <div
      ref={cardRef}
      className={cx(styles.proseCard, visible && styles.proseVisible)}
    >
      <h2 className={styles.proseTitle}>{title}</h2>
      <div className={styles.proseParagraphs}>
        {paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className={styles.proseBody}>
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

function ChallengesList({ items }) {
  const [listRef, visible] = useRevealOnView(0.15);

  return (
    <ol
      ref={listRef}
      className={cx(styles.challenges, visible && styles.challengesVisible)}
    >
      {items.map((item, index) => (
        <li
          key={item.number}
          className={styles.challenge}
          style={{ "--stagger": `${index * 160}ms` }}
        >
          <span className={styles.challengeIcon}>
            <img
              src={item.icon ?? challengeIcons[index % challengeIcons.length]}
              alt=""
            />
          </span>
          <div className={styles.challengeText}>
            <h3 className={styles.challengeTitle}>
              {item.number}. {item.title}
            </h3>
            <p className={styles.cardBody}>{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function MetricGrid({ metrics, size = "lg" }) {
  const valueClass = size === "lg" ? styles.metricValueLg : styles.metricValueMd;
  const labelClass = size === "lg" ? styles.metricLabelLg : styles.metricLabelMd;

  return (
    <dl className={styles.metrics}>
      {metrics.map((metric) => (
        <div key={metric.label} className={styles.metric}>
          <dt className="srOnly">{metric.label}</dt>
          <dd className={styles.metric}>
            <span className={valueClass}>
              <CountUpValue value={metric.value} />
            </span>
            <span className={labelClass}>{metric.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ShiftCard({ item, tone }) {
  return (
    <li className={tone === "after" ? styles.shiftCardAfter : styles.shiftCard}>
      <span
        className={
          tone === "after" ? styles.shiftIconAfter : styles.shiftIconBefore
        }
      >
        <img src={item.icon} alt="" />
      </span>
      <span className={styles.shiftText}>
        <span className={styles.shiftTitle}>{item.title}</span>
        <span className={styles.shiftBody}>{item.body}</span>
      </span>
    </li>
  );
}

function CxMark() {
  return (
    <svg viewBox="70 89 64 30" className={styles.shiftCxLogo} aria-hidden="true">
      <path d="M118.884 110.288L123.042 105.317C123.121 105.222 123.268 105.226 123.343 105.324L132.287 117.195C132.326 117.245 132.289 117.318 132.226 117.318H120.641V115.092H122.288L118.877 110.574C118.812 110.489 118.815 110.37 118.884 110.288Z" fill="#02A6DC" />
      <path d="M122.042 93.7314L118.88 97.5121L120.783 99.9302L126.113 93.7314H122.042Z" fill="#02A6DC" />
      <path d="M126.103 99.0858V93.7314L120.773 99.9302L123.054 102.828L126.103 99.0858Z" fill="#036687" />
      <path d="M126.065 93.7367H117.099L118.4 91.5315C118.663 91.0871 119.14 90.8145 119.656 90.8145H132.061C132.209 90.8145 132.302 90.9761 132.226 91.104L126.065 101.523V93.7367Z" fill="#08043A" />
      <path d="M110.723 90.8535H103.311C103.214 90.8535 103.16 90.9663 103.222 91.0415L113.671 103.835C113.764 103.949 113.763 104.113 113.67 104.226L102.827 117.302C102.765 117.377 102.818 117.491 102.916 117.491H110.161C110.341 117.491 110.512 117.412 110.629 117.274L121.704 104.227C121.8 104.114 121.801 103.948 121.707 103.833L111.197 91.0771C111.08 90.9355 110.906 90.8535 110.723 90.8535Z" fill="#08043A" />
      <path d="M83.7456 100.257L72.3779 103.946C72.3779 103.946 81.851 117.491 82.2868 117.491H101.763C101.763 117.491 96.7806 110.632 96.2122 110.632H86.1139C85.8297 110.632 82.6088 105.848 81.1689 103.946C81.0526 103.792 83.7456 100.257 83.7456 100.257Z" fill="#08043A" />
      <path d="M81.1485 90.8525C80.757 90.8525 72.3779 102.367 72.3779 102.367C72.3779 102.367 82.6689 99.4261 83.9414 98.6764C84.4399 98.3826 84.5247 97.35 85.1423 97.35H96.3601C96.8887 97.35 101.763 90.8525 101.763 90.8525H81.1485Z" fill="#02A6DC" />
    </svg>
  );
}

function orthogonalPath(x1, y1, x2, y2, bendX) {
  if (Math.abs(y2 - y1) < 2) return `M ${x1} ${y1} H ${x2}`;
  const r = Math.min(10, Math.abs(y2 - y1) / 2, Math.abs(bendX - x1), Math.abs(x2 - bendX));
  const dir = y2 > y1 ? 1 : -1;
  return `M ${x1} ${y1} H ${bendX - r} Q ${bendX} ${y1} ${bendX} ${y1 + dir * r} V ${y2 - dir * r} Q ${bendX} ${y2} ${bendX + r} ${y2} H ${x2}`;
}

function useDrawLoop(ref, drawMs = 3400, holdMs = 1500, fadeMs = 450, threshold = 0.2) {
  const [anim, setAnim] = useState(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { p: reduced ? 1 : 0, fading: false };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let frame = null;
    let inView = false;
    const cycleMs = drawMs + holdMs + fadeMs;
    let start = performance.now();

    const tick = (now) => {
      if (!inView) {
        frame = null;
        return;
      }
      const elapsed = (now - start) % cycleMs;
      if (elapsed <= drawMs) {
        setAnim({ p: elapsed / drawMs, fading: false });
      } else if (elapsed <= drawMs + holdMs) {
        setAnim({ p: 1, fading: false });
      } else {
        setAnim({ p: 1, fading: true });
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && frame === null) {
          start = performance.now();
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [ref, drawMs, holdMs, fadeMs, threshold]);

  return anim;
}

function ShiftDiagram({ before, after }) {
  const gridRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const badgeRef = useRef(null);
  const [geom, setGeom] = useState(null);
  const anim = useDrawLoop(gridRef, 3400, 1500, 450, 0.2);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;

    const measure = () => {
      const leftList = leftRef.current;
      const rightList = rightRef.current;
      const badge = badgeRef.current;
      if (!leftList || !rightList || !badge || window.innerWidth < 1024) {
        setGeom(null);
        return;
      }

      const gr = grid.getBoundingClientRect();
      const br = badge.getBoundingClientRect();
      const leftCards = Array.from(leftList.children).map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.right - gr.left, y: r.top - gr.top + r.height / 2 };
      });
      const rightCards = Array.from(rightList.children).map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left - gr.left, y: r.top - gr.top + r.height / 2 };
      });

      setGeom({
        width: gr.width,
        height: gr.height,
        hubLeft: br.left - gr.left,
        hubRight: br.right - gr.left,
        cy: br.top - gr.top + br.height / 2,
        leftCards,
        rightCards,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [before, after]);

  const seg = (from, to) =>
    Math.min(1, Math.max(0, (anim.p - from) / (to - from)));

  return (
    <div ref={gridRef} className={styles.shift}>
      <ul ref={leftRef} className={styles.shiftList}>
        {before.map((item) => (
          <ShiftCard key={item.title} item={item} tone="before" />
        ))}
      </ul>

      <div className={styles.shiftHub}>
        <span ref={badgeRef} className={styles.shiftCxBadge}>
          <CxMark />
        </span>
      </div>

      <ul ref={rightRef} className={styles.shiftList}>
        {after.map((item) => (
          <ShiftCard key={item.title} item={item} tone="after" />
        ))}
      </ul>

      {geom && (
        <svg
          viewBox={`0 0 ${geom.width} ${geom.height}`}
          className={cx(
            styles.shiftSvgOverlay,
            anim.fading && styles.shiftSvgFading,
          )}
          aria-hidden="true"
        >
          {geom.leftCards.map((pt, i) => {
            const count = geom.leftCards.length;
            const slot = 1 / count;
            const pLeft = seg(i * slot, i * slot + slot * 0.48);
            const offset = (i - (count - 1) / 2) * 14;
            const targetY = geom.cy + offset;
            const targetX = geom.hubLeft - 10;
            const isOuter = i === 0 || i === count - 1;
            const gap = targetX - pt.x;
            const bendX = pt.x + gap * (isOuter ? 0.62 : 0.38);
            return (
              <g key={`l-${i}`} opacity={pLeft > 0 ? 1 : 0}>
                <circle cx={pt.x} cy={pt.y} r="4" fill="#f5d0cc" />
                <path
                  d={orthogonalPath(pt.x + 4, pt.y, targetX, targetY, bendX)}
                  pathLength="100"
                  fill="none"
                  stroke="#e07a6e"
                  strokeWidth="1.4"
                  strokeDasharray="100"
                  strokeDashoffset={100 * (1 - pLeft)}
                />
                <path
                  d={`M ${targetX - 1} ${targetY - 4} L ${targetX + 6} ${targetY} L ${targetX - 1} ${targetY + 4} z`}
                  fill="#e07a6e"
                  opacity={pLeft >= 0.9 ? 1 : 0}
                />
              </g>
            );
          })}

          {geom.rightCards.map((pt, i) => {
            const count = geom.rightCards.length;
            const slot = 1 / count;
            const pRight = seg(i * slot + slot * 0.45, (i + 1) * slot);
            const offset = (i - (count - 1) / 2) * 14;
            const startY = geom.cy + offset;
            const startX = geom.hubRight + 6;
            const targetX = pt.x - 8;
            const isOuter = i === 0 || i === count - 1;
            const gap = targetX - startX;
            const bendX = startX + gap * (isOuter ? 0.38 : 0.62);
            return (
              <g key={`r-${i}`} opacity={pRight > 0 ? 1 : 0}>
                <circle cx={startX} cy={startY} r="4" fill="#c7e8d6" />
                <path
                  d={orthogonalPath(startX + 4, startY, targetX, pt.y, bendX)}
                  pathLength="100"
                  fill="none"
                  stroke="#168a52"
                  strokeWidth="1.4"
                  strokeDasharray="100"
                  strokeDashoffset={100 * (1 - pRight)}
                />
                <path
                  d={`M ${targetX - 1} ${pt.y - 4} L ${targetX + 6} ${pt.y} L ${targetX - 1} ${pt.y + 4} z`}
                  fill="#168a52"
                  opacity={pRight >= 0.9 ? 1 : 0}
                />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

function ApproachDiagram({ steps }) {
  const listRef = useRef(null);
  const [connectors, setConnectors] = useState(null);
  const anim = useDrawLoop(listRef, 3600, 1500, 450, 0.12);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const measure = () => {
      if (window.innerWidth < 768) {
        setConnectors(null);
        return;
      }

      const lr = list.getBoundingClientRect();
      const cards = Array.from(list.children)
        .filter((el) => el.tagName === "LI")
        .map((el) => el.getBoundingClientRect());

      const paths = [];
      for (let i = 0; i < cards.length - 1; i += 1) {
        const cur = cards[i];
        const next = cards[i + 1];
        const fromLeft = i % 2 === 0;
        const startX = fromLeft
          ? cur.left - lr.left + cur.width * 0.84
          : cur.left - lr.left + cur.width * 0.16;
        const startY = cur.bottom - lr.top + 16;
        const endY = next.top - lr.top + next.height / 2;
        const endX = fromLeft
          ? next.left - lr.left - 24
          : next.right - lr.left + 24;
        const r = 18;
        const dirX = endX > startX ? 1 : -1;
        const d = `M ${startX} ${startY} V ${endY - r} Q ${startX} ${endY} ${startX + dirX * r} ${endY} H ${endX}`;
        paths.push({ startX, startY, endX, endY, dirX, d });
      }

      setConnectors({
        width: lr.width,
        height: lr.height,
        paths,
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [steps]);

  const seg = (from, to) =>
    Math.min(1, Math.max(0, (anim.p - from) / (to - from)));

  return (
    <div className={styles.approachWrap}>
      <ol ref={listRef} className={styles.approach}>
        {steps.map((step, index) => (
          <li
            key={step.number}
            className={cx(
              styles.approachStep,
              index % 2 === 1 && styles.approachStepRight,
            )}
          >
            <span className={styles.approachIcon}>
              <img
                src={
                  step.icon ?? approachIcons[index % approachIcons.length]
                }
                alt=""
              />
            </span>
            <div className={styles.approachText}>
              <h3 className={styles.approachTitle}>
                {step.number}. {step.title}
              </h3>
              <p className={styles.approachBody}>{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      {connectors && (
        <svg
          viewBox={`0 0 ${connectors.width} ${connectors.height}`}
          className={cx(
            styles.approachSvg,
            anim.fading && styles.approachSvgFading,
          )}
          aria-hidden="true"
        >
          <defs>
            {connectors.paths.map((item, idx) => (
              <linearGradient
                key={`g-${idx}`}
                id={`approach-grad-${idx}`}
                gradientUnits="userSpaceOnUse"
                x1={item.startX}
                y1={item.startY}
                x2={item.endX}
                y2={item.endY}
              >
                <stop offset="0%" stopColor="#82d645" />
                <stop offset="100%" stopColor="#157f4b" />
              </linearGradient>
            ))}
          </defs>

          {connectors.paths.map((item, idx) => {
            const count = connectors.paths.length;
            const slot = 1 / count;
            const pArrow = seg(idx * slot, (idx + 1) * slot);
            const tipX = item.endX + item.dirX * 8;
            const baseX = item.endX - item.dirX * 2;
            return (
              <g key={idx} opacity={pArrow > 0 ? 1 : 0}>
                <circle cx={item.startX} cy={item.startY} r="6" fill="#82d645" />
                <path
                  d={item.d}
                  pathLength="100"
                  fill="none"
                  stroke={`url(#approach-grad-${idx})`}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="100"
                  strokeDashoffset={100 * (1 - pArrow)}
                />
                <path
                  d={`M ${baseX} ${item.endY - 6} L ${tipX} ${item.endY} L ${baseX} ${item.endY + 6} z`}
                  fill="#157f4b"
                  opacity={pArrow >= 0.9 ? 1 : 0}
                />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const study = caseStudyBySlug(slug);

  usePageMeta(study?.meta.client, study?.intro);

  if (!study) return <Navigate to="/case-studies" replace />;

  const meta = [
    { icon: metaIcons.client, label: "Client", value: study.meta.client },
    { icon: metaIcons.industry, label: "Industry", value: study.meta.industry },
    { icon: metaIcons.services, label: "Services", value: study.meta.services },
  ];

  return (
    <>
      <section className={styles.detailHero}>
        <Container className={styles.detailHeroInner}>
          <div className={styles.detailHead}>
            <h1 className={styles.detailTitle}>{study.title}</h1>
            <p className={styles.detailIntro}>{study.intro}</p>
          </div>

          <dl className={styles.meta}>
            {meta.map((item) => (
              <div key={item.label} className={styles.metaItem}>
                <span className={styles.metaIcon}>
                  <img src={item.icon} alt="" />
                </span>
                <div className={styles.metaText}>
                  <dt className={styles.metaLabel}>{item.label}</dt>
                  <dd className={styles.metaValue}>{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.impact.title}
            subtitle={study.impact.subtitle}
          />
          <MetricGrid key={slug} metrics={study.impact.metrics} />
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container>
          <ProseSection
            key={slug}
            title={study.about.title}
            paragraphs={study.about.paragraphs}
          />
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.challengesLayout}>
          <SectionHeading
            title={study.challenges.title}
            subtitle={study.challenges.subtitle}
            className={styles.challengesHeading}
          />
          <ChallengesList key={slug} items={study.challenges.items} />
        </Container>
      </section>

      <section className={styles.shiftSection}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.shift.title}
            subtitle={study.shift.subtitle}
          />
          <ShiftDiagram
            before={study.shift.before}
            after={study.shift.after}
          />
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.approach.title}
            subtitle={study.approach.subtitle}
          />
          <ApproachDiagram steps={study.approach.steps} />
        </Container>
      </section>

      <section className={styles.outcomesSection}>
        <Container className={styles.outcomesLayout}>
          <SectionHeading
            title={study.outcomes.title}
            subtitle={study.outcomes.subtitle}
            className={styles.outcomesHeading}
          />
          <dl key={slug} className={styles.outcomesGrid}>
            {study.outcomes.metrics.map((metric) => (
              <div key={metric.label} className={styles.outcomesTile}>
                <dt className="srOnly">{metric.label}</dt>
                <dd className={styles.outcomesTileInner}>
                  <span className={styles.outcomesValue}>
                    <CountUpValue value={metric.value} />
                  </span>
                  <span className={styles.outcomesLabel}>{metric.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaPanel title={study.cta.title} body={study.cta.body} />
    </>
  );
}
