import Image from "next/image";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import { Container, DarkButton, SectionHeading } from "@/components/ui";

type Card = {
  /** Raster gradient Figma uses as the heading fill, or a CSS gradient. */
  titleFill: { image: string } | { css: string };
  tint: string;
  tools: { icon: string; label: string }[];
  photo: string;
  ring: string;
};

const cards: Record<string, Card> = {
  "ui-ux-and-product-design": {
    titleFill: { image: asset.uiUxAndProductDesign },
    tint: "#fef2e2",
    tools: [
      { icon: asset.figmaLogomark1, label: "Figma" },
      { icon: asset.element, label: "Miro" },
      { icon: asset.sketchLogomark, label: "Sketch" },
    ],
    photo: asset.circleFrame,
    ring: asset.l1,
  },
  "custom-software-solutions": {
    titleFill: { image: asset.customSoftwareSolutions },
    tint: "#f8fef3",
    tools: [
      { icon: asset.appsCodingHtml6, label: "HTML5" },
      { icon: asset.appsCodingCss4, label: "CSS3" },
      { icon: asset.appsCodingJs1, label: "JavaScript" },
    ],
    photo: asset.circleFrame1,
    ring: asset.l2,
  },
  "seo-and-sem": {
    titleFill: { image: asset.seoSem },
    tint: "#eaf9ff",
    tools: [
      { icon: asset.semrushLogomark1, label: "Semrush" },
      { icon: asset.bufferLogomark1, label: "Buffer" },
      { icon: asset.ahref1, label: "Ahrefs" },
    ],
    photo: asset.circleFrame2,
    ring: asset.l3,
  },
  "branding-and-creative-design": {
    titleFill: { image: asset.brandingAndCreativeDesign },
    tint: "#fadcfe",
    tools: [
      { icon: asset.illustrator1, label: "Illustrator" },
      { icon: asset.photoshop1, label: "Photoshop" },
      { icon: asset.canvaLogomark, label: "Canva" },
    ],
    photo: asset.circleFrame3,
    ring: asset.l4,
  },
  "web-and-app-development": {
    titleFill: {
      css: "linear-gradient(-90deg, rgb(2, 166, 220) 0%, rgb(29, 211, 153) 100%)",
    },
    tint: "#e1fff9",
    tools: [
      { icon: asset.logosNextjsOriginal, label: "Next.js" },
      { icon: asset.group2, label: "React" },
      { icon: asset.codePenLogomark, label: "CodePen" },
    ],
    photo: asset.circleFrame4,
    ring: asset.l5,
  },
  "digital-marketing": {
    titleFill: { image: asset.digitalMarketing },
    tint: "#ffdaed",
    tools: [
      { icon: asset.googleAds1, label: "Google Ads" },
      { icon: asset.googleAnalyticsLogomark1, label: "Google Analytics" },
      { icon: asset.mailchimpLogomark, label: "Mailchimp" },
    ],
    photo: asset.circleFrame5,
    ring: asset.l6,
  },
};

export function Services() {
  return (
    <section className="py-16" data-node-id="1113:7854">
      <Container className="flex flex-col items-center gap-12">
        <SectionHeading
          title="Our Services"
          subtitle="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
          className="max-w-[736px]"
        />

        {/* The cards stack and pin as you scroll, as in the prototype. */}
        <ul className="flex w-full max-w-[1015px] flex-col gap-12">
          {services.map((service) => {
            const card = cards[service.slug];
            const fill =
              "image" in card.titleFill
                ? {
                    backgroundImage: `url("${card.titleFill.image}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }
                : { backgroundImage: card.titleFill.css };

            return (
              <li
                key={service.slug}
                className="sticky top-24 overflow-hidden rounded-[24px] border-2 border-[#f8f8f8] px-7 py-10 lg:px-15 lg:py-16"
                style={{
                  backgroundImage: `linear-gradient(to right, #ffffff 34.135%, ${card.tint} 100%)`,
                }}
              >
                <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
                  <div className="flex w-full max-w-[336px] flex-col gap-6">
                    <div className="flex flex-col gap-3">
                      <h3
                        className="w-fit bg-clip-text text-h5 font-medium text-transparent"
                        style={fill}
                      >
                        {service.title}
                      </h3>
                      <p className="text-[16px] text-body">
                        {service.description}
                      </p>
                    </div>
                    <DarkButton href={`/services/${service.slug}`}>
                      Know More
                    </DarkButton>
                  </div>

                  <div className="flex items-center">
                    <ul className="z-2 -mr-4 flex flex-col justify-center gap-[22px]">
                      {card.tools.map((tool) => (
                        <li
                          key={tool.label}
                          className="flex size-[37px] items-center justify-center rounded-full border-[0.385px] border-neutral-300 bg-white drop-shadow-[0_0.51px_1.656px_rgba(0,0,0,0.11)]"
                        >
                          <Image
                            src={tool.icon}
                            alt={tool.label}
                            width={21}
                            height={21}
                            className="size-[20.5px] object-contain"
                          />
                        </li>
                      ))}
                    </ul>

                    <div className="relative z-1 hidden h-[299px] w-[329px] shrink-0 sm:block">
                      <Image
                        src={card.photo}
                        alt=""
                        fill
                        sizes="329px"
                        className="rounded-[123px] object-cover"
                      />
                      <Image
                        src={card.ring}
                        alt=""
                        width={283}
                        height={149}
                        className="pointer-events-none absolute top-[16.5px] left-[-3px] h-[283.87px] w-[150px] rotate-[90.23deg] object-contain"
                      />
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
