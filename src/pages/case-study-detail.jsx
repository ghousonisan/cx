import { useEffect, useRef, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { cx } from "@/lib/cx";

import { asset } from "@/lib/assets";
import { caseStudyBySlug, metaIcons } from "@/lib/case-studies-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { useStartProject } from "@/lib/start-project";
import { Container, SectionHeading } from "@/components/ui";
import AnimatedContent from "@/components/animated-content";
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

function ShiftCard({ item, tone, index = 0, highlighted = false }) {
  return (
    <li
      className={cx(
        tone === "after" ? styles.shiftCardAfter : styles.shiftCard,
        highlighted && styles.shiftCardHit,
      )}
      style={{ "--shift-i": index }}
    >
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

function boxRelativeTo(el, container) {
  let x = 0;
  let y = 0;
  let cur = el;
  while (cur && cur !== container) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent;
  }
  return {
    left: x,
    right: x + el.offsetWidth,
    top: y,
    cy: y + el.offsetHeight / 2,
  };
}

function useDrawLoop(
  ref,
  drawMs = 3400,
  holdMs = 1500,
  fadeMs = 450,
  observerArg = 0.2,
  delayMs = 0,
) {
  const observerThreshold =
    typeof observerArg === "number" ? observerArg : (observerArg.threshold ?? 0);
  const observerRootMargin =
    typeof observerArg === "number" ? "0px" : (observerArg.rootMargin ?? "0px");
  const resetOffscreen =
    typeof observerArg === "number" ? false : Boolean(observerArg.resetOffscreen);

  const [anim, setAnim] = useState(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { p: reduced ? 1 : 0, fading: false, active: reduced };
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
      const sinceStart = now - start;
      if (sinceStart < delayMs) {
        setAnim((prev) =>
          prev.p === 0 && !prev.fading && prev.active
            ? prev
            : { p: 0, fading: false, active: true },
        );
      } else {
        const elapsed = (sinceStart - delayMs) % cycleMs;
        if (elapsed <= drawMs) {
          setAnim({ p: elapsed / drawMs, fading: false, active: true });
        } else if (elapsed <= drawMs + holdMs) {
          setAnim({ p: 1, fading: false, active: true });
        } else {
          setAnim({ p: 1, fading: true, active: true });
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (resetOffscreen) {
          if (entry.isIntersecting) {
            inView = true;
            if (frame === null) {
              start = performance.now();
              frame = requestAnimationFrame(tick);
            }
          }
          return;
        }
        inView = entry.isIntersecting;
        if (inView && frame === null) {
          start = performance.now();
          frame = requestAnimationFrame(tick);
        }
      },
      { threshold: observerThreshold, rootMargin: observerRootMargin },
    );

    observer.observe(el);

    let resetObserver = null;
    if (resetOffscreen) {
      resetObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            inView = false;
            if (frame !== null) {
              cancelAnimationFrame(frame);
              frame = null;
            }
            setAnim({ p: 0, fading: false, active: false });
          }
        },
        { threshold: 0, rootMargin: "0px" },
      );
      resetObserver.observe(el);
    }

    return () => {
      observer.disconnect();
      if (resetObserver) resetObserver.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [
    ref,
    drawMs,
    holdMs,
    fadeMs,
    observerThreshold,
    observerRootMargin,
    resetOffscreen,
    delayMs,
  ]);

  return anim;
}

function ShiftDiagram({ before, after }) {
  const gridRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const badgeRef = useRef(null);
  const [geom, setGeom] = useState(null);
  const anim = useDrawLoop(
    gridRef,
    5800,
    1800,
    850,
    { threshold: 0, rootMargin: "0px 0px -35% 0px", resetOffscreen: true },
    2200,
  );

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

      const b = boxRelativeTo(badge, grid);
      const leftCards = Array.from(leftList.children).map((el) => {
        const box = boxRelativeTo(el, grid);
        return { x: box.right, y: box.cy };
      });
      const rightCards = Array.from(rightList.children).map((el) => {
        const box = boxRelativeTo(el, grid);
        return { x: box.left, y: box.cy };
      });

      setGeom({
        width: grid.clientWidth,
        height: grid.clientHeight,
        hubLeft: b.left,
        hubRight: b.right,
        cy: b.cy,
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
    <div
      ref={gridRef}
      className={cx(styles.shift, anim.active && styles.shiftVisible)}
    >
      <ul ref={leftRef} className={cx(styles.shiftList, styles.shiftListBefore)}>
        {before.map((item, i) => (
          <ShiftCard key={item.title} item={item} tone="before" index={i} />
        ))}
      </ul>

      <div className={styles.shiftHub}>
        <span ref={badgeRef} className={styles.shiftCxBadge}>
          <CxMark />
        </span>
      </div>

      <ul ref={rightRef} className={cx(styles.shiftList, styles.shiftListAfter)}>
        {after.map((item, i) => {
          const count = after.length;
          const slot = 1 / count;
          const pRight = seg(i * slot + slot * 0.45, (i + 1) * slot);
          const highlighted = Boolean(geom) && !anim.fading && pRight >= 0.88;
          return (
            <ShiftCard
              key={item.title}
              item={item}
              tone="after"
              index={i}
              highlighted={highlighted}
            />
          );
        })}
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
  const anim = useDrawLoop(
    listRef,
    4800,
    1500,
    550,
    { threshold: 0, rootMargin: "0px 0px -30% 0px", resetOffscreen: true },
    380,
  );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const measure = () => {
      if (window.innerWidth < 768) {
        setConnectors(null);
        return;
      }

      const cards = Array.from(list.children)
        .filter((el) => el.tagName === "LI")
        .map((el) => {
          const box = boxRelativeTo(el, list);
          return {
            left: box.left,
            right: box.right,
            top: box.top,
            bottom: box.top + el.offsetHeight,
            width: el.offsetWidth,
            height: el.offsetHeight,
          };
        });

      const paths = [];
      for (let i = 0; i < cards.length - 1; i += 1) {
        const cur = cards[i];
        const next = cards[i + 1];
        const fromLeft = i % 2 === 0;
        const startX = fromLeft
          ? cur.left + cur.width * 0.84
          : cur.left + cur.width * 0.16;
        const startY = cur.bottom + 16;
        const endY = next.top + next.height / 2;
        const endX = fromLeft ? next.left - 24 : next.right + 24;
        const r = 18;
        const dirX = endX > startX ? 1 : -1;
        const d = `M ${startX} ${startY} V ${endY - r} Q ${startX} ${endY} ${startX + dirX * r} ${endY} H ${endX}`;
        paths.push({ startX, startY, endX, endY, dirX, d });
      }

      setConnectors({
        width: list.clientWidth,
        height: list.clientHeight,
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

  const slot = steps.length > 1 ? 1 / (steps.length - 1) : 1;

  return (
    <div className={styles.approachWrap}>
      <ol ref={listRef} className={styles.approach}>
        {steps.map((step, index) => {
          const prevArrow =
            index > 0 ? seg((index - 1) * slot, index * slot) : 0;
          const shown = connectors
            ? anim.active && !anim.fading && (index === 0 || prevArrow >= 0.72)
            : anim.active;
          const highlighted =
            Boolean(connectors) && !anim.fading && prevArrow >= 0.88;
          return (
            <li
              key={step.number}
              className={cx(
                styles.approachStep,
                index % 2 === 1 && styles.approachStepRight,
                shown && styles.approachStepShown,
                highlighted && styles.approachStepHit,
              )}
              style={
                !connectors
                  ? { "--approach-delay": `${index * 110}ms` }
                  : undefined
              }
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
          );
        })}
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
  const { openModal } = useStartProject();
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
          <AnimatedContent
            key={`hero-head-${slug}`}
            distance={44}
            duration={0.8}
            stagger={0.1}
            threshold={0.05}
            className={styles.detailHead}
          >
            <h1 className={styles.detailTitle}>{study.title}</h1>
            <p className={styles.detailIntro}>{study.intro}</p>
          </AnimatedContent>

          <AnimatedContent
            key={`hero-meta-${slug}`}
            as="dl"
            distance={36}
            duration={0.75}
            delay={0.16}
            stagger={0.1}
            threshold={0.05}
            className={styles.meta}
          >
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
          </AnimatedContent>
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

      <section className={cx(styles.section, styles.approachSection)}>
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

      <CtaPanel
        title={study.cta.title}
        body={study.cta.body}
        action={study.cta.action}
        onAction={openModal}
      />
    </>
  );
}
