import Image from "next/image";

import { asset } from "@/lib/assets";
import { PrimaryButton, SecondaryButton } from "@/components/ui";

/** One circular industry chip from the hero diagram. */
function IndustryChip({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="flex items-center justify-center rounded-full border-[4.914px] border-[rgba(219,219,219,0.22)] bg-white p-[9.828px]">
      <Image
        src={icon}
        alt={label}
        width={30}
        height={30}
        className="size-[29.48px]"
      />
    </span>
  );
}

/** A connector line plus its animated pulse overlay. */
function FlowLine({
  line,
  pulse,
  style,
  flip,
}: {
  line: string;
  pulse: string;
  style: React.CSSProperties;
  flip?: boolean;
}) {
  return (
    <span className="absolute block" style={style}>
      <Image src={line} alt="" fill sizes="200px" className="object-fill" />
      <Image
        src={pulse}
        alt=""
        fill
        sizes="200px"
        className={`object-fill ${flip ? "scale-x-[-1]" : ""}`}
      />
    </span>
  );
}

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

export function Hero() {
  return (
    <section
      className="relative mx-auto mt-[18px] w-full max-w-[1440px] overflow-hidden rounded-b-[72px] px-6 py-16 shadow-[0_4px_23.1px_0_rgba(0,0,0,0.07)] lg:px-25"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgb(234, 250, 255) 0%, rgba(255, 255, 255, 0) 100%), linear-gradient(0deg, rgb(255, 255, 255) 0%, rgba(248, 248, 248, 0) 100%)",
      }}
      data-node-id="18:59"
    >
      {/* Decorative orbit ring behind the hero. */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-[17px] left-1/2 block size-[1365px] -translate-x-1/2 rotate-[-90deg] opacity-70"
      >
        <Image src={asset.e1} alt="" fill sizes="1365px" className="object-contain" />
      </span>

      <div className="relative mx-auto flex w-full max-w-[1240px] flex-col items-center gap-[72px]">
        <div className="flex w-full max-w-[746px] flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-5">
            <h1 className="text-center text-[32px] leading-tight font-medium text-navy md:text-h1">
              Building Digital Solutions That Move{" "}
              <span className="text-gradient-brand">Business Forward</span>
            </h1>
            <p className="text-center text-[17px] text-body md:text-h6">
              From first impression to final conversion, we build digital
              experiences that attract attention, create engagement, and move
              your business forward.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-[18px]">
            <PrimaryButton href="/contact">Start a Project</PrimaryButton>
            <SecondaryButton href="/contact">
              Get Free Consultation
            </SecondaryButton>
          </div>
        </div>

        {/* Industry diagram — 478px stage, scaled down on small screens. */}
        <div className="w-full overflow-hidden">
          <div className="mx-auto w-[478px] origin-top scale-[0.62] sm:scale-100">
            <div className="relative flex flex-col items-center gap-[50.26px]">
              <span
                aria-hidden
                className="pointer-events-none absolute top-[75.39px] left-[30.71px] block h-[90.46px] w-[416.58px]"
              >
                <Image src={asset.halo} alt="" fill sizes="417px" />
              </span>

              <span
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 block h-[241.23px] w-[478px]"
              >
                {flowLines.map((flow) => (
                  <FlowLine
                    key={`${flow.line}-${flow.left}-${flow.top}`}
                    line={flow.line}
                    pulse={flow.pulse}
                    style={{
                      left: flow.left,
                      top: flow.top,
                      width: flow.width,
                      height: 48.02,
                    }}
                  />
                ))}
                {/* Centre drop — zero-width vertical connector. */}
                <span className="absolute top-[51.37px] left-[239px] block h-[48.02px] w-px">
                  <Image src={asset.line4} alt="" fill sizes="2px" />
                  <Image src={asset.pulse3} alt="" fill sizes="2px" />
                </span>
              </span>

              <div className="relative flex w-full items-center gap-[58.08px]">
                {topRow.map((item) => (
                  <IndustryChip key={item.label} {...item} />
                ))}
              </div>

              <p className="relative rounded-full border-[1.117px] border-orange bg-white/20 px-[31.27px] py-[8.94px] text-[17.87px] font-medium text-body">
                Your Gateway to Digital Realm
              </p>

              <div className="relative flex items-center gap-[56.96px]">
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
