import { useState } from "react";

import { asset } from "@/lib/assets";
import { StartProjectModal } from "../start-project-modal";
import { useScheduleCall } from "../schedule-call";
import { PrimaryButton, SecondaryButton } from "../ui";
import styles from "./hero.module.css";

const topRow = [
  { icon: asset.health, label: "Healthcare" },
  { icon: asset.containerTruck, label: "Logistics" },
  { icon: asset.factory02, label: "Manufacturing" },
  { icon: asset.student, label: "Education" },
  { icon: asset.dish02, label: "Hospitality" },
];

const bottomRow = [
  { icon: asset.bank, label: "Banking" },
  { icon: asset.home09, label: "Real estate" },
  { icon: asset.healtcare, label: "Wellness" },
  { icon: asset.labor, label: "Construction" },
];

// Shared viewBox height of every Figma "Flow lines" ribbon.
const PULSE_H = 48.0234;

// Positions are taken straight from the Figma "Flow lines" frame (478 × 241).
// Each pulse carries the centre-line path + viewBox width of its ribbon, plus
// its Figma pulse index (1–9) so the travelling segments cascade in the same
// order the design animates them. `d` traces from the badge side outward.
const flowLines = [
  {
    line: asset.line2,
    pulse: 1,
    left: 24.57,
    top: 51.37,
    width: 117.94,
    vbw: 119.053,
    d: "M118.495 48.0234H119.053C119.053 44.2 117.087 41.0519 113.774 38.431C110.473 35.8193 105.792 33.6935 100.24 31.8848C89.1339 28.2668 74.3436 25.8593 59.6164 23.4605C44.8595 21.0569 30.1657 18.6622 19.1589 15.0766C13.6546 13.2836 9.12087 11.2073 5.97246 8.71652C2.83567 6.23493 1.11682 3.3801 1.11682 0",
  },
  {
    line: asset.line3,
    pulse: 2,
    left: 131.79,
    top: 51.37,
    width: 58.97,
    vbw: 60.085,
    d: "M59.5266 48.0234H60.085C60.085 40.5779 56.2537 35.6199 50.6177 31.9479C45.0151 28.2977 37.566 25.8752 30.2155 23.4807C22.8239 21.0729 15.5309 18.693 10.077 15.1397C4.65654 11.6082 1.11682 6.96155 1.11682 0",
  },
  {
    line: asset.line5,
    pulse: 4,
    left: 287.25,
    top: 51.37,
    width: 58.97,
    vbw: 60.085,
    d: "M0.558411 48.0234H1.11682C1.11682 41.0618 4.65654 36.4152 10.077 32.8836C15.5309 29.3303 22.8239 26.9505 30.2155 24.5426C37.566 22.1482 45.0151 19.7257 50.6177 16.0755C56.2537 12.4035 60.085 7.44546 60.085 0",
  },
  {
    line: asset.line6,
    pulse: 5,
    left: 335.49,
    top: 51.37,
    width: 117.94,
    vbw: 119.053,
    d: "M0.558411 48.0234H1.11682C1.11682 44.6433 2.83567 41.7884 5.97246 39.3068C9.12087 36.8161 13.6546 34.7398 19.1589 32.9467C30.1657 29.3612 44.8595 26.9664 59.6164 24.5628C74.3436 22.1641 89.1339 19.7565 100.24 16.1385C105.792 14.3299 110.473 12.2041 113.774 9.59239C117.087 6.97149 119.053 3.82341 119.053 0",
  },
  {
    line: asset.line7,
    pulse: 6,
    left: 79.85,
    top: 141.84,
    width: 87.53,
    vbw: 88.6478,
    d: "M88.0894 0H87.531C87.531 6.84792 82.352 11.513 74.1882 15.0963C66.0438 18.671 55.1636 21.0611 44.2042 23.4663C33.2808 25.8635 22.2783 28.2757 14.0107 31.9044C5.76245 35.5247 0 40.4643 0 48.0234",
  },
  {
    line: asset.line8,
    pulse: 7,
    left: 185.95,
    top: 141.84,
    width: 29.18,
    vbw: 30.2938,
    d: "M29.7354 0H29.177C29.177 7.09911 27.3834 11.7784 24.7318 15.2699C22.0634 18.7834 18.4992 21.136 14.8398 23.5453C11.205 25.9384 7.47493 28.3881 4.67261 32.078C1.85353 35.7901 0 40.7155 0 48.0234",
  },
  {
    line: asset.line9,
    pulse: 8,
    left: 262.87,
    top: 141.84,
    width: 29.18,
    vbw: 30.2938,
    d: "M0.558411 0H0C0 7.3079 1.85353 12.2333 4.67261 15.9453C7.47493 19.6353 11.205 22.085 14.8398 24.4781C18.4992 26.8873 22.0634 29.2399 24.7318 32.7535C27.3834 36.245 29.177 40.9243 29.177 48.0234",
  },
  {
    line: asset.line10,
    pulse: 9,
    left: 310.62,
    top: 141.84,
    width: 87.53,
    vbw: 88.6478,
    d: "M0.558411 0H0C0 7.55909 5.76245 12.4986 14.0107 16.1189C22.2783 19.7477 33.2808 22.1599 44.2042 24.5571C55.1636 26.9622 66.0438 29.3524 74.1882 32.9271C82.352 36.5103 87.531 41.1754 87.531 48.0234",
  },
];

// Centre drop into the badge (Figma "Pulse 3") — a 1px-wide vertical ribbon.
const centreDrop = {
  pulse: 3,
  vbw: 1.11682,
  d: "M0.558411 48.0234L0.558411 0",
};

/** One flowing dark segment that travels along a connector line. */
function FlowPulse({ pulse, vbw, d }) {
  return (
    <svg
      className={styles.pulseSvg}
      viewBox={`0 0 ${vbw} ${PULSE_H}`}
      preserveAspectRatio="none"
    >
      <path
        className={styles.pulsePath}
        d={d}
        pathLength="1"
        style={{ animationDelay: `${(pulse - 1) * 0.08}s` }}
      />
    </svg>
  );
}

/** One circular industry chip from the hero diagram. */
function IndustryChip({ icon, label }) {
  return (
    <span className={styles.chip}>
      <img src={icon} alt={label} />
    </span>
  );
}

export function Hero() {
  const { openScheduleCall } = useScheduleCall();
  const [projectModalOpen, setProjectModalOpen] = useState(false);

  return (
    <section className={styles.hero}>
      <span aria-hidden className={styles.orbitRing}>
        <img src={asset.e1} alt="" />
      </span>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.headings}>
            <h1 className={styles.title}>
              Building Digital Solutions That Move{" "}
              <span className={styles.accent}>Business Forward</span>
            </h1>
            <p className={styles.subtitle}>
              From first impression to final conversion, we build digital
              experiences that attract attention, create engagement, and move
              your business forward.
            </p>
          </div>

          <div className={styles.actions}>
            <PrimaryButton onClick={() => setProjectModalOpen(true)}>
              Start a Project
            </PrimaryButton>
            <SecondaryButton onClick={openScheduleCall}>
              Get Free Consultation
            </SecondaryButton>
          </div>
        </div>

        <div className={styles.stageClip}>
          <div className={styles.stage}>
            <div className={styles.diagram}>
              <span aria-hidden className={styles.halo}>
                <img src={asset.halo} alt="" />
              </span>

              <span aria-hidden className={styles.flowLines}>
                {flowLines.map((flow) => (
                  <span
                    key={`${flow.line}-${flow.left}-${flow.top}`}
                    className={styles.flowLine}
                    style={{
                      left: flow.left,
                      top: flow.top,
                      width: flow.width,
                      height: PULSE_H,
                    }}
                  >
                    <img src={flow.line} alt="" />
                    <FlowPulse pulse={flow.pulse} vbw={flow.vbw} d={flow.d} />
                  </span>
                ))}
                <span className={styles.centreDrop}>
                  <img src={asset.line4} alt="" />
                  <FlowPulse
                    pulse={centreDrop.pulse}
                    vbw={centreDrop.vbw}
                    d={centreDrop.d}
                  />
                </span>
              </span>

              <div className={styles.chipRowTop}>
                {topRow.map((item) => (
                  <IndustryChip key={item.label} {...item} />
                ))}
              </div>

              <p className={styles.badge}>Your Gateway to Digital Realm</p>

              <div className={styles.chipRowBottom}>
                {bottomRow.map((item) => (
                  <IndustryChip key={item.label} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <StartProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
      />
    </section>
  );
}
