import { Fragment, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { DashboardActivity } from "@/components/dashboard-activity";
import { FieldError, useFormValidation } from "@/components/form-validation";
import { Tiles } from "@/components/home/portfolio/shared";
import { RocketIcon, SuccessPopup } from "@/components/success-popup";
import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { site } from "@/lib/site";
import { reportSendFailure, sendForm } from "@/lib/submit-form";
import { DeskPieces, PIECE_COUNT } from "./desk-pieces";
import { Band, cs, kit } from "./kit";
import styles from "./mukkani.module.css";

const icon = (name) => cs(`icons/mukkani-${name}.svg`);

const FACTS = [
  ["Client", "Mukkani"],
  ["Industry", "Food & Breakfast Subscriptions"],
  ["Project type", "Custom Software"],
  ["Services provided", "Custom Software, Business Automation"],
];

const PROBLEMS = [
  { text: "Manual data entry", image: "pencil" },
  { text: "Paper-based record management", image: "file-text" },
  { text: "Repetitive calculations", image: "calculator" },
  { text: "Everything written by hand", image: "file-spreadsheet" },
  { text: "No record history to look back on", image: "clock" },
  { text: "No system to track the day", image: "no-system" },
];

const CHANGES = [
  ["Paper records", "Digital records"],
  ["Manual calculations", "Automated calculations"],
  ["Handwritten notebooks", "Centralized dashboard"],
  ["Manual reporting", "Instant reports"],
  ["Phone-based tracking", "Real-time status tracking"],
];

const STEPS = [
  { title: "Centralized Dashboard", text: "All essential business information in one place.", point: "The day starts with one screen, not a notebook.", colour: "#e3efff", height: 347 },
  { title: "Automated Data Management", text: "Reduce repetitive data entry and simplify record management.", point: "Enter it once. It updates everywhere.", colour: "#e4f5ec", height: 314 },
  { title: "Smart Calculations", text: "Automatically process calculations based on business rules.", point: "Totals the team can trust without rechecking.", colour: "#fcebdd", height: 403 },
  { title: "Real-Time Tracking", text: "Monitor ongoing activities through a centralized interface.", point: "See what is moving without making a call.", colour: "#dff4fc", height: 325 },
  { title: "Reports & Analytics", text: "Generate business reports without manual compilation.", point: "Reports are ready when the question comes up.", colour: "#ece6fa", height: 336 },
  { title: "User Access Management", text: "Provide appropriate access to different team members.", point: "Everyone sees what they need, and nothing more.", colour: "#eceff4", height: 325 },
];

const SIMPLIFIED = { "--rb": "#eaf3ff", "--rc": "#0058c4" };
const REMOVED = { "--rb": "#fce9e7", "--rc": "#b53a31" };
const AUTOMATED = { "--rb": "#e6f6ee", "--rc": "#0f6b4d" };

const BEFORE = [
  { title: "Manual Entry", image: "pencil-2", result: "Simplified", tone: SIMPLIFIED },
  { title: "Spreadsheet Update", image: "file-spreadsheet-2", result: "Removed", tone: REMOVED },
  { title: "Manual Calculation", image: "calculator-2", result: "Automated", tone: AUTOMATED },
  { title: "Follow-up", image: "phone", result: "Automated", tone: AUTOMATED },
  { title: "Report Preparation", image: "file-text-2", result: "Automated", tone: AUTOMATED },
];

const AFTER = [
  { title: "Digital Entry", text: "One record, entered once", src: icon("cursor") },
  { title: "Automated Processing", text: "Rules and totals run by themselves", src: icon("refresh-cw") },
  { title: "Live Dashboard & Reports", text: "Always current, for the whole team", src: icon("layout-dashboard-white") },
];

/** From each old step down to the new one that replaces it. */
const FLOWS = [
  "M112 0C112 90 180 70 180 168",
  "M366 0C366 90 594 70 594 168",
  "M620 0C620 90 646 70 646 168",
  "M874 0C874 90 1034 70 1034 168",
  "M1128 0C1128 90 1086 70 1086 168",
];

const RESULTS = [
  { text: "Less Manual Work", offset: -4 },
  { text: "Faster Reporting", offset: 246 },
  { text: "Improved Accuracy", offset: 86 },
  { text: "Better Visibility", offset: 416 },
  { text: "Simplified Operations", offset: 166 },
];

/* How long a word takes to come in, and how far behind it the next one is, in ms. */
const ARRIVAL = { length: 1100, next: 140 };

/* How long to wait before each thing in the results: the label, title and tag follow
   each other closely, and a line waits until the last word of the one before is in place. */
const resultsGap = (place) => {
  const before = RESULTS[place - 4];
  if (!before) return 180;
  return ARRIVAL.length + ARRIVAL.next * (before.text.split(" ").length - 1);
};

const FOUNDERS = [
  { name: "G. Priya", time: "0:02" },
  { name: "G. Sathiya Seelan", time: "0:22" },
  { name: "S. Siva", time: "0:39" },
];

const clamp = (value) => Math.min(1, Math.max(0, value));

/**
 * Drives the reading bar and the timeline rail from the scroll position, and
 * returns how many timeline steps have been reached.
 */
/* How far down its step each dot sits, as a share of the step (200 of 640). */
const DOT_AT = 0.3125;

function useReadingProgress(pageRef, stepsRef) {
  const [reached, setReached] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const page = pageRef.current;
      const steps = stepsRef.current;
      if (!page || !steps) return;
      const box = page.getBoundingClientRect();
      page.style.setProperty("--read", clamp(-box.top / Math.max(1, box.height - window.innerHeight)));
      const list = steps.getBoundingClientRect();
      const tip = window.innerHeight * 0.55;
      const progress = clamp((tip - list.top) / list.height);
      steps.style.setProperty("--rail", progress);
      setReached(
        [...steps.children].filter((step) => {
          const { top, height } = step.getBoundingClientRect();
          return top + height * DOT_AT <= tip;
        }).length,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pageRef, stepsRef]);

  return reached;
}

/* Any element that plays its animation (`on`) once `share` of it is in view, on every
   visit. With `risen`, its top must also have risen that far up the screen, in percent. */
function Play({ tag: Tag = "div", share = 0.3, risen = 0, className, ...rest }) {
  const ref = useRef(null);
  const seen = useReplay(ref, share);
  const arrived = useArrived(ref, seen, risen);
  return <Tag ref={ref} className={cx(className, arrived && styles.on)} {...rest} />;
}

function Enquiry() {
  const id = useId();
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { errors, formProps, validateAll, fieldProps } = useFormValidation();

  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!validateAll(form)) return;
    setPending(true);
    sendForm(form, { kind: "contact", source: "Mukkani case study" })
      .then(() => {
        form.reset();
        setSubmitted(true);
      })
      .catch(reportSendFailure)
      .finally(() => setPending(false));
  };

  return (
    <>
      <Play tag="form" share={0.25} className={styles.form} {...formProps} onSubmit={submit}>
        <div>
          <label htmlFor={`${id}-name`}>Your name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" data-rule="text" data-label="Name" {...fieldProps("name")} />
          <FieldError name="name" errors={errors} />
        </div>
        <div>
          <label htmlFor={`${id}-contact`}>Phone or email</label>
          <input id={`${id}-contact`} name="phone_or_email" data-rule="text" data-label="Phone or email" {...fieldProps("phone_or_email")} />
          <FieldError name="phone_or_email" errors={errors} />
        </div>
        <div>
          <label htmlFor={`${id}-message`}>What do you need?</label>
          <textarea
            id={`${id}-message`}
            name="message"
            maxLength={2000}
            defaultValue="Interested in a business management solution similar to Mukkani."
          />
        </div>
        <p className={styles.reference}>
          <img src={icon("layers")} alt="" />
          Referencing: Mukkani, Custom Business Management Software
        </p>
        <button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Discuss a Similar Project"}
          <img src={art("arrow-right-white.svg")} alt="" />
        </button>
      </Play>
      {submitted ? (
        <SuccessPopup
          onDone={() => setSubmitted(false)}
          icon={<RocketIcon />}
          title="Project enquiry received"
          text="Our team will contact you within 24 hours."
        />
      ) : null}
    </>
  );
}

const logoLayer = (part) => cs(`mukkani-logo-${part}.webp`);

/* The curved parts of the logo. Each stroke runs down the middle of its part and
   uncovers it as it grows, so the part looks drawn. */
const STROKES = [
  { part: "crescent", width: 120, className: styles.drawCrescent, d: "M450 530C410 600 350 638 285 638C180 638 108 560 108 460C108 410 125 370 160 330" },
  { part: "arc", width: 130, className: styles.drawArc, d: "M140 650C70 580 35 500 38 420C42 290 140 200 270 200C350 200 410 235 470 300" },
  { part: "stem", width: 60, className: styles.drawStem, d: "M124 195C105 120 70 60 -5 36" },
];

/* The opening waits for the logo's layers, so no part of it plays unseen. */
function useLogoReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    const done = () => live && setReady(true);
    const layers = ["name", "leaf", ...STROKES.map(({ part }) => part)];
    Promise.allSettled(
      layers.map((part) => {
        const image = new Image();
        image.src = logoLayer(part);
        return image.decode();
      }),
    ).then(done);
    const fallback = setTimeout(done, 1500);
    return () => {
      live = false;
      clearTimeout(fallback);
    };
  }, []);

  return ready;
}

const REPLAY_STEPS = Array.from({ length: 21 }, (_, step) => step / 20);

/* True once `share` of the element is in view, or it takes up a fifth of a short
   screen. False again once it has fully left, so it plays on every return. */
function useReplay(ref, share) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, intersectionRatio, intersectionRect, rootBounds } = entries.at(-1);
        const fillsScreen = intersectionRect.height >= rootBounds.height * 0.2;
        if (!isIntersecting) setPlaying(false);
        else if (intersectionRatio >= share || fillsScreen) setPlaying(true);
      },
      { threshold: REPLAY_STEPS, rootMargin: "-64px 0px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, share]);

  return playing;
}

/* True once the top of the element has risen `height` percent of the way up the
   screen, or is already above it. Starts over whenever `active` turns off. */
function useArrived(ref, active, height) {
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    if (!active) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.at(-1).isIntersecting) return;
        setArrived(true);
        observer.disconnect();
      },
      { rootMargin: `100000px 0px -${height}% 0px` },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      setArrived(false);
    };
  }, [active, height, ref]);

  return arrived;
}

function Logo({ ready }) {
  const ref = useRef(null);
  const playing = useReplay(ref, 0.8);

  return (
    <span ref={ref} className={cx(styles.logo, ready && playing && styles.opened)}>
      <svg viewBox="0 0 500 271" preserveAspectRatio="none" aria-hidden="true">
        {STROKES.map(({ part, width, className, d }) => (
          <g key={part}>
            <mask id={`mukkani-draw-${part}`} maskUnits="userSpaceOnUse" x="0" y="0" width="500" height="271">
              <path
                d={d}
                transform="translate(106 68) scale(0.2086)"
                fill="none"
                stroke="#ffffff"
                strokeWidth={width}
                pathLength="1"
                strokeDasharray="1.02 2"
                className={className}
              />
            </mask>
            <image href={logoLayer(part)} width="500" height="271" mask={`url(#mukkani-draw-${part})`} />
          </g>
        ))}
      </svg>
      <img src={logoLayer("leaf")} alt="" className={styles.logoLeaf} />
      <img src={logoLayer("name")} alt="Mukkani" className={styles.logoName} />
    </span>
  );
}

/* Rows of a list whose middle is above `line`, measured down from the top of the list. */
const rowsAbove = (list, line) =>
  [...list.children].filter((row) => row.offsetTop - list.offsetTop + row.offsetHeight / 2 <= line).length;

/* The same for everything in a section that jumps in. */
const jumpsAbove = (section, line) =>
  [...section.querySelectorAll(`.${styles.stair}`)].filter((piece) => {
    const top = piece.offsetTop - (piece.offsetParent === section ? 0 : section.offsetTop);
    return top + piece.offsetHeight / 2 <= line;
  }).length;

/* The lines take turns: the first comes from the left of the screen, the next from the
   right. Each starts whole, just past the edge.
   Its words leave in turn, the one with furthest to go first, so none has to pass another. */
function useSides(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current;
    const measure = () => {
      const width = section.offsetWidth;
      for (const piece of section.querySelectorAll(`.${styles.stair}`)) {
        const { offsetLeft: left, offsetWidth } = piece;
        const fromRight = piece.matches("li:nth-child(even)");
        piece.style.setProperty("--along", `${fromRight ? width - left : -left - offsetWidth}px`);
        [...piece.children]
          .sort((a, b) => a.offsetTop - b.offsetTop || (a.offsetLeft - b.offsetLeft) * (fromRight ? 1 : -1))
          .forEach((word, turn) => word.style.setProperty("--wait", `${turn * ARRIVAL.next}ms`));
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    return () => observer.disconnect();
  }, [sectionRef]);
}

/* How many rows of a list to show. A row counts once its middle is on screen, and rows
   that are there together follow each other `gap` ms apart. Measured from the list, as
   the rows themselves are moved by their animation. Back to none when `active` ends. */
function useRowsInView(listRef, active, gap, countAbove = rowsAbove) {
  const [reached, setReached] = useState(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    const list = listRef.current;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const visible = window.innerHeight * 0.94 - list.getBoundingClientRect().top;
      const inView = countAbove(list, visible);
      setReached((most) => Math.max(most, inView));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      setReached(0);
      setShown(0);
    };
  }, [active, countAbove, listRef]);

  useEffect(() => {
    if (shown >= reached) return undefined;
    const wait = typeof gap === "function" ? gap(shown) : gap;
    const next = setTimeout(() => setShown(shown + 1), shown ? wait : 0);
    return () => clearTimeout(next);
  }, [gap, reached, shown]);

  return shown;
}

/* One step of the solution. The picture comes in from the left of the screen and the
   words from the right, in black and white until the line reaches the step's dot. */
function Step({ step: { title, text, point, colour, height }, index, coloured }) {
  const ref = useRef(null);
  const entered = useReplay(ref, 0.2);

  return (
    <li
      ref={ref}
      className={cx(entered && styles.entered, coloured && styles.coloured)}
      style={{ "--c": colour, "--h": `calc(${height} * var(--u))` }}
    >
      <div className={styles.preview}>
        <img src={cs(`mukkani-step-${index + 1}.webp`)} alt="" loading="lazy" style={index === 0 ? { objectPosition: "left" } : undefined} />
      </div>
      <span className={styles.dot} data-on={coloured} />
      <div className={styles.stepCopy}>
        <span>0{index + 1}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <div>
          <img src={icon("check-2")} alt="" />
          {point}
        </div>
      </div>
    </li>
  );
}

/* A heading cut into letters, so they can come in one by one. Screen readers get the
   whole text. Letters stay grouped by word, so lines still break between words. */
function LetterTitle({ ref, text, className }) {
  let count = 0;
  return (
    <h2 ref={ref} aria-label={text} className={className}>
      {text.split(" ").map((word, index) => (
        <span key={index} aria-hidden="true">
          {index ? "\u00a0" : ""}
          {[...word].map((letter, place) => (
            <i key={place} style={{ "--i": count++ }}>
              {letter}
            </i>
          ))}
        </span>
      ))}
    </h2>
  );
}

export default function MukkaniStudy() {
  const pageRef = useRef(null);
  const stepsRef = useRef(null);
  const reached = useReadingProgress(pageRef, stepsRef);
  const copyRef = useRef(null);
  const ready = useLogoReady();
  const copyPlaying = useReplay(copyRef, 0.35);
  const mockRef = useRef(null);
  const [mockLoaded, setMockLoaded] = useState(false);
  const mockPlaying = useReplay(mockRef, 0.15) && mockLoaded;
  const mockArrived = useArrived(mockRef, mockPlaying, 60);
  const challengeRef = useRef(null);
  const headingRef = useRef(null);
  const deskRef = useRef(null);
  const problemsRef = useRef(null);
  const [papersReady, setPapersReady] = useState(0);
  const deskPlaying = useReplay(deskRef, 0.25) && papersReady >= PIECE_COUNT;
  const challengeSeen = useReplay(challengeRef, 0);
  const headingArrived = useArrived(headingRef, challengeSeen, 50);
  const titleArrived = useArrived(headingRef, challengeSeen, 25);
  // On phones the list sits below the picture, so it also has to be on screen.
  const problemsArrived = useArrived(problemsRef, challengeSeen, 5);

  const changedRef = useRef(null);
  const changedTitleRef = useRef(null);
  const pairsRef = useRef(null);
  const changedSeen = useReplay(changedRef, 0);
  const changedTitleArrived = useArrived(changedTitleRef, changedSeen, 35);
  // The rows wait for the table's heading to reach the middle of the screen, and for
  // the two halves they are written on. Then each shows when it is on screen itself.
  const tableRef = useRef(null);
  const tableArrived = useArrived(tableRef, changedSeen, 50);
  const [halvesLanded, setHalvesLanded] = useState(false);

  const halvesRising = useArrived(changedRef, changedSeen, 25);
  useEffect(() => {
    if (!halvesRising) return undefined;
    return () => setHalvesLanded(false);
  }, [halvesRising]);

  const solutionRef = useRef(null);
  const solutionEntered = useReplay(solutionRef, 0.35);
  // Phones have no halves to wait for.
  const onPhone = window.matchMedia("(max-width: 899px)").matches;
  const rowsShown = useRowsInView(pairsRef, tableArrived && (halvesLanded || onPhone), 350);

  // The old steps come up one by one. The new ones wait for the last of them.
  const workflowRef = useRef(null);
  const beforeRef = useRef(null);
  const afterRef = useRef(null);
  const workflowSeen = useReplay(workflowRef, 0);
  const beforeShown = useRowsInView(beforeRef, workflowSeen, 250);
  const afterShown = useRowsInView(afterRef, beforeShown === BEFORE.length, 300);

  // The label, title and tag are the first three to jump in, then every line below.
  const resultsRef = useRef(null);
  const resultsSeen = useReplay(resultsRef, 0);
  const stairsDown = useRowsInView(resultsRef, resultsSeen, resultsGap, jumpsAbove);
  useSides(resultsRef);
  const stair = (place) => cx(styles.stair, place < stairsDown && styles.stepped);

  const goToEnquiry = (event) => {
    event.preventDefault();
    document.getElementById("similar-project")?.scrollIntoView();
  };

  return (
    <div ref={pageRef} className={cx(kit.page, styles.page)}>
      <Band as="header" className={styles.bar}>
        <Link to="/">
          <img src={icon("arrow-left")} alt="" />
          Back to Portfolio
        </Link>
        <a href="#similar-project" onClick={goToEnquiry}>
          Let’s Talk
          <img src={icon("arrow-up-right")} alt="" className={styles.talkArrow} />
        </a>
        <span className={styles.progress} />
      </Band>

      <Band className={styles.intro}>
        <Tiles count={30} className={styles.tiles} />
        <Logo ready={ready} />
        <div ref={copyRef} className={cx(ready && copyPlaying && styles.opened)}>
          <p className={styles.kind}>Custom Business Management Software</p>
          <h1>
            From Manual <br className={kit.narrow} />
            Processes
            <br className={kit.wide} /> <br className={kit.narrow} />
            to Smarter <br className={kit.narrow} />
            Operations.
          </h1>
          <p className={styles.lead}>
            Mukkani delivers fresh-cut fruit and salad breakfasts to subscribers in
            Tiruchirappalli. We designed one system to run the daily work behind
            every box.
          </p>
        </div>
        <div ref={mockRef} className={cx(styles.mock, mockPlaying && styles.dropped, mockArrived && styles.arrived)}>
          <div className={styles.mockScreen}>
            <img
              src={cs("mukkani-dashboard.webp")}
              width={2160}
              height={1414}
              alt="Mukkani business dashboard, sample data"
              onLoad={() => setMockLoaded(true)}
              onError={() => setMockLoaded(true)}
            />
            {mockPlaying ? <DashboardActivity /> : null}
          </div>
          <div className={styles.routeChip}>
            <i>
              <img src={icon("check-2")} alt="" />
            </i>
            <span>
              Zone A delivered
              <small>34 of 34 boxes</small>
            </span>
          </div>
          <div className={styles.reportChip}>
            <i>
              <img src={art("chart-column.svg")} alt="" className={styles.whiteIcon} />
            </i>
            <span>
              Daily report ready
              <small>Prepared automatically</small>
            </span>
          </div>
        </div>
      </Band>
      <Play tag={Band} as="dl" className={styles.facts}>
        {FACTS.map(([term, detail]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </Play>

      <section ref={challengeRef} className={cx(kit.wrap, styles.challenge)}>
        <p className={styles.eyebrow}>THE CHALLENGE</p>
        <h2 ref={headingRef} className={cx(styles.falling, titleArrived && styles.fallen)}>
          <span>How</span> <span>Things</span>
          <br />
          <span>Worked</span> <span>Before.</span>
        </h2>
        <div ref={deskRef} className={styles.desk}>
          <DeskPieces playing={deskPlaying} onReady={() => setPapersReady((count) => count + 1)} />
          <img
            src={cs("mukkani-desk.webp")}
            width={1409}
            height={1649}
            alt="Handwritten order sheets and sticky notes"
            loading="lazy"
          />
        </div>
        <ul ref={problemsRef} className={cx(headingArrived && problemsArrived && styles.listed)}>
          {PROBLEMS.map(({ text, image }, index) => (
            <li key={text} style={{ "--i": index }}>
              <img src={icon(image)} alt="" />
              {text}
            </li>
          ))}
        </ul>
      </section>

      <section
        ref={changedRef}
        className={cx(kit.wrap, styles.changed, halvesRising && styles.risen)}
      >
        <span className={cx(styles.half, styles.manual)} />
        <span
          className={cx(styles.half, styles.automated)}
          onAnimationEnd={() => setHalvesLanded(true)}
        >
          <Tiles count={9} className={styles.tiles} />
        </span>
        <p className={styles.eyebrow}>THE TRANSFORMATION</p>
        <LetterTitle
          ref={changedTitleRef}
          text="What Changed?"
          className={cx(styles.letters, changedTitleArrived && styles.spelled)}
        />
        <div ref={tableRef}>
          <div className={styles.sides}>
            <p>
              <span>Before</span>
              Manual Process
            </p>
            <p>
              <span>After</span>
              Automated Process
            </p>
          </div>
          <ul ref={pairsRef} className={styles.pairs}>
            {CHANGES.map(([before, after], index) => (
              <li key={before} className={cx(styles.pair, index < rowsShown && styles.shown)} style={{ "--i": index }}>
                <p>
                  <small>Before</small>
                  {before}
                </p>
                <p>
                  <small>After</small>
                  {after}
                </p>
                <span className={styles.check}>
                  <img src={icon("check")} alt="" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Band className={styles.solution}>
        <header ref={solutionRef} className={cx(styles.fromSides, solutionEntered && styles.entered)}>
          <p className={styles.eyebrow}>OUR SOLUTION</p>
          <h2>
            Built Around
            <br />
            Their Business.
          </h2>
          <p>
            We shaped the software around the way the team already works, so
            every screen follows a step they know.
          </p>
        </header>
        <ol ref={stepsRef} className={styles.steps}>
          {STEPS.map((step, index) => (
            <Step key={step.title} step={step} index={index} coloured={index < reached} />
          ))}
        </ol>
      </Band>

      <Band ref={workflowRef} className={styles.workflow}>
        <p className={styles.eyebrow}>HOW IT WORKS</p>
        <h2>
          From Multiple Steps to
          <br className={kit.wide} /> One Connected Workflow.
        </h2>
        <p className={styles.phase}>Before</p>
        <ol ref={beforeRef} className={cx(styles.old, beforeShown > 0 && styles.begun)}>
          {BEFORE.map(({ title, image, result, tone }, index) => (
            <li key={title} style={tone} className={cx(index < beforeShown && styles.up)}>
              <img src={icon(image)} alt="" />
              {title}
              <b>{result}</b>
              {index < BEFORE.length - 1 ? <img src={icon("chevron-right")} alt="" className={styles.next} /> : null}
            </li>
          ))}
        </ol>
        <svg viewBox="0 0 1240 168" fill="none" stroke="url(#mukkani-flow)" strokeWidth="2" className={cx(styles.flows, afterShown > 0 && styles.begun)} aria-hidden="true">
          <defs>
            <linearGradient id="mukkani-flow" x1="0" y1="0" x2="0" y2="168" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c3ccd8" />
              <stop offset="1" stopColor="#006ff7" />
            </linearGradient>
          </defs>
          {FLOWS.map((d) => (
            <path key={d} d={d} pathLength="1" />
          ))}
        </svg>
        <img src={icon("chevron-right-blue")} alt="" className={cx(styles.down, afterShown > 0 && styles.begun)} />
        <p className={cx(styles.phase, styles.phaseAfter, afterShown > 0 && styles.begun)}>After</p>
        <ol ref={afterRef} className={styles.new}>
          {AFTER.map(({ title, text, src }, index) => (
            <li key={title} className={cx(index < afterShown && styles.up)}>
              <img src={src} alt="" />
              <h3>{title}</h3>
              <p>{text}</p>
              {index < AFTER.length - 1 ? <img src={icon("connection-arrow")} alt="" className={styles.join} /> : null}
            </li>
          ))}
        </ol>
      </Band>

      <Band ref={resultsRef} className={styles.results}>
        <p className={cx(styles.eyebrow, stair(0))}>THE RESULTS</p>
        <h2 className={stair(1)}>The Difference It Made.</h2>
        <ul className={styles.words}>
          {RESULTS.map(({ text, offset }, index) => (
            <li key={text} style={{ "--x": `calc(${offset} * var(--u))` }} className={stair(2 + index)}>
              {text.split(" ").map((word, place) => (
                <Fragment key={word}>
                  {place ? " " : null}
                  <span style={{ "--length": `${ARRIVAL.length}ms` }}>{word}</span>
                </Fragment>
              ))}
            </li>
          ))}
        </ul>
      </Band>

      <Band className={styles.feedback}>
        <Play tag="p" share={1} risen={10} className={styles.eyebrow}>
          CLIENT FEEDBACK
        </Play>
        <Play tag="h2" share={1} risen={10}>
          Hear It From Mukkani.
        </Play>
        <Play share={0.2} className={styles.panel}>
          <h3>
            Three founders,
            <br />
            one review.
          </h3>
          <p>Press play when you want to watch. Sound can be turned on or off.</p>
          {/* Still from the design: swap for the player once the video is supplied. */}
          <Play tag="img" share={0} risen={25} src={cs("mukkani-video.webp")} width={788} height={1400} alt="G. Sathiya Seelan, founder of Mukkani, in the client review video" loading="lazy" className={styles.video} />
          <Play tag="ol" className={styles.founders}>
            {FOUNDERS.map(({ name, time }) => (
              <li key={name}>
                <span className={styles.play}>
                  <img src={icon("play")} alt="" />
                </span>
                <span>
                  <b>{name}</b>
                  <small>Founder, Mukkani</small>
                </span>
                <time>{time}</time>
              </li>
            ))}
          </Play>
        </Play>
      </Band>

      <Play tag={Band} share={0.25} className={styles.enquiry} id="similar-project">
        <Tiles count={20} className={styles.tiles} />
        <div className={styles.enquiryCopy}>
          <h2>
            Need a Similar
            <br className={kit.wide} /> Solution for Your
            <br className={kit.wide} /> Business?
          </h2>
          <p>
            Let’s understand your workflow and build a solution tailored to your
            business needs.
          </p>
          <Play share={0.6} className={styles.contacts}>
            <a href={`https://wa.me/${site.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
              <img src={icon("message-circle")} alt="" />
              WhatsApp us
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>
              <img src={icon("phone-2")} alt="" />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <img src={icon("mail")} alt="" />
              {site.email}
            </a>
          </Play>
          <Link to="/" className={styles.enquiryBack}>
            <img src={icon("arrow-left-2")} alt="" />
            Back to Portfolio
          </Link>
        </div>
        <Enquiry />
      </Play>

      <Band as="nav" aria-label="More projects" className={styles.projects}>
        <Play tag={Link} share={0.9} to="/" className={styles.all}>
          <img src={icon("layout-dashboard")} alt="" />
          Back to All Projects
        </Play>
        <Play tag={Link} to="/case-studies/inilaxa" className={styles.project} style={{ "--c": "#5a1826", "--tc": "#f6e7cb" }}>
          <p>
            <img src={icon("arrow-left-3")} alt="" />
            Previous Project
          </p>
          <h3>Inilaxa</h3>
          <img src={cs("mukkani-prev.webp")} alt="" loading="lazy" />
        </Play>
        <Play tag={Link} to="/case-studies/nesswa" className={styles.project} style={{ "--c": "#f9d9df", "--tc": "#14265a" }}>
          <p>
            Next Project
            <img src={icon("arrow-right")} alt="" />
          </p>
          <h3>Nesswa</h3>
          <img src={cs("mukkani-next.webp")} alt="" loading="lazy" />
        </Play>
      </Band>
    </div>
  );
}
