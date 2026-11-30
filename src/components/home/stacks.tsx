import Image from "next/image";

import { asset } from "@/lib/assets";
import {
  Container,
  EyebrowPill,
  PrimaryButton,
  SectionHeading,
} from "@/components/ui";
import { Marquee } from "@/components/marquee";

/* ------------------------------------------------------------------ *
 * AI Stack — the node diagram of AI tools the team works with.
 * ------------------------------------------------------------------ */

function AiNode({
  icon,
  label,
  size = 59,
  framed = true,
}: {
  icon: string;
  label: string;
  size?: number;
  framed?: boolean;
}) {
  if (!framed) {
    return (
      <span className="relative block" style={{ width: size, height: size }}>
        <Image src={icon} alt={label} fill sizes={`${size}px`} className="object-contain" />
      </span>
    );
  }

  return (
    <span
      className="flex items-center justify-center rounded-[7.6px] bg-white p-[5.19px] drop-shadow-[0_0_3.561px_rgba(0,0,0,0.09)]"
      style={{ width: size, height: size }}
    >
      <Image
        src={icon}
        alt={label}
        width={size - 12}
        height={size - 12}
        className="object-contain"
      />
    </span>
  );
}

export function AiStack() {
  return (
    <section className="py-16" data-node-id="267:1632">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow={<EyebrowPill>AI Stack</EyebrowPill>}
          title="AI Tools That Makes our Work flow Easier"
          subtitle="Powered by modern technologies, creative tools, and development frameworks that turn ambitious ideas into reality."
          className="max-w-[663px] gap-5"
        />

        <div className="relative flex flex-col items-center gap-[23.6px]">
          {/* Connector lines behind the nodes. */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 hidden h-[362.94px] w-[322px] -translate-x-1/2 sm:block"
          >
            {[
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
            ].map((line, index) => (
              <span
                key={index}
                className="absolute block"
                style={{
                  left: line.left,
                  top: line.top,
                  width: line.w,
                  height: line.h,
                  transform: line.flip ? "scaleY(-1) rotate(180deg)" : undefined,
                }}
              >
                <Image src={line.src} alt="" fill sizes="80px" />
              </span>
            ))}
          </span>

          <span className="relative flex h-[43.3px] flex-col items-center justify-center rounded-[5.57px] bg-white p-[3.8px] drop-shadow-[0_0_2.611px_rgba(0,0,0,0.09)]">
            <Image
              src={asset.openai1}
              alt="OpenAI"
              width={36}
              height={35}
              className="h-[35.2px] w-[35.7px]"
            />
          </span>

          <div className="relative flex items-center gap-[63px]">
            <AiNode icon={asset.component11} label="Claude" framed={false} />
            <AiNode icon={asset.group1} label="Anthropic" />
          </div>

          <div className="relative flex items-center gap-[58px]">
            <AiNode icon={asset.frame1295} label="Windsurf" framed={false} />
            <AiNode icon={asset.frame1293} label="Cursor" framed={false} />
          </div>

          <div className="relative flex items-center gap-[58px]">
            <AiNode icon={asset.openai2} label="OpenAI" framed={false} />
            <AiNode icon={asset.cursor11} label="Cursor" framed={false} />
          </div>

          <div className="relative flex items-center gap-[58px]">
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
    <section className="py-10" data-node-id="96:639">
      <Container>
        <div
          className="flex flex-col items-center gap-16 overflow-hidden rounded-[32px] px-7 py-16 lg:px-13"
          style={{
            backgroundImage:
              "linear-gradient(113.95deg, rgb(233, 119, 53) 1.08%, rgb(244, 158, 101) 24.7%, rgb(255, 188, 100) 102.06%)",
          }}
        >
          <SectionHeading
            eyebrow={<EyebrowPill tone="white">Tech Stack</EyebrowPill>}
            title="The Technology Behind the Experience"
            subtitle="Powered by modern technologies, creative tools, and development frameworks that turn ambitious ideas into reality."
            tone="invert"
            className="max-w-[710px] gap-[15px]"
          />

          <Marquee duration={32} gap="gap-[27px]" className="w-full max-w-[693px]">
            {techLogos.map((logo) => (
              <span
                key={logo.label}
                className="flex size-[52.85px] shrink-0 items-center justify-center rounded-[8.8px] border-[0.55px] border-neutral-300 bg-white p-[9.9px]"
              >
                <Image
                  src={logo.icon}
                  alt={logo.label}
                  width={33}
                  height={33}
                  className="size-[33px] object-contain"
                />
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
    <section className="px-6 pt-10 lg:px-25" data-node-id="1141:3776">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center overflow-hidden rounded-[40px] bg-linear-to-r from-navy to-royal px-8 py-16 lg:px-18 lg:py-20">
        <div className="flex max-w-[977px] flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-4 text-center text-white">
            <h2 className="text-[28px] font-medium md:text-h3">
              Your Next Digital Move Starts Here.
            </h2>
            <p className="max-w-[732px] text-[17px] md:text-h6">
              We create tailored digital experiences that solve real business
              challenges, engage your audience, and create opportunities for
              growth.
            </p>
          </div>
          <PrimaryButton href="/contact">Start a Project</PrimaryButton>
        </div>
      </div>
    </section>
  );
}
