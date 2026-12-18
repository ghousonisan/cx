import { asset } from "@/lib/assets";
import { useStartProject } from "@/lib/start-project";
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

// Positions are taken straight from the Figma "Flow lines" frame (478 × 241).
const flowLines = [
  { line: asset.line2, pulse: asset.pulse1, left: 24.57, top: 51.37, width: 117.94 },
  { line: asset.line3, pulse: asset.pulse2, left: 131.79, top: 51.37, width: 58.97 },
  { line: asset.line5, pulse: asset.pulse4, left: 287.25, top: 51.37, width: 58.97 },
  { line: asset.line6, pulse: asset.pulse5, left: 335.49, top: 51.37, width: 117.94 },
  { line: asset.line7, pulse: asset.pulse6, left: 79.85, top: 141.84, width: 87.53 },
  { line: asset.line8, pulse: asset.pulse7, left: 185.95, top: 141.84, width: 29.18 },
  { line: asset.line9, pulse: asset.pulse8, left: 262.87, top: 141.84, width: 29.18 },
  { line: asset.line10, pulse: asset.pulse9, left: 310.62, top: 141.84, width: 87.53 },
];

/** One circular industry chip from the hero diagram. */
function IndustryChip({ icon, label }) {
  return (
    <span className={styles.chip}>
      <img src={icon} alt={label} />
    </span>
  );
}

export function Hero() {
  const { openModal } = useStartProject();

  return (
    <section className={styles.hero}>
      <span aria-hidden className={styles.orbitRing}>
        <img src={asset.e1} alt="" />
      </span>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <div className={styles.headings}>
            <h1 className={styles.title}>
              Websites, apps and marketing built around{" "}
              <span className={styles.accent}>your business</span>
            </h1>
            <p className={styles.subtitle}>
             We’re Cipher MuteX, a digital team based in Tiruchirappalli. We design and build websites, apps and custom software, and help customers find you through search and digital marketing.

            </p>
          </div>

          <div className={styles.actions}>
            <PrimaryButton onClick={openModal}>Start a Project</PrimaryButton>
            <SecondaryButton to="/contact">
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
                      height: 48.02,
                    }}
                  >
                    <img src={flow.line} alt="" />
                    <img src={flow.pulse} alt="" />
                  </span>
                ))}
                <span className={styles.centreDrop}>
                  <img src={asset.line4} alt="" />
                  <img src={asset.pulse3} alt="" />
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
    </section>
  );
}
