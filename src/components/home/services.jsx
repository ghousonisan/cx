import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import { Container, DarkButton, SectionHeading } from "../ui";
import styles from "./services.module.css";

const cards = {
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
    <section className={styles.section}>
      <Container className={styles.inner}>
        <SectionHeading
          title="Our Services"
          subtitle="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
          className={styles.heading}
        />

        <ul className={styles.cards}>
          {services.map((service) => {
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
                className={styles.card}
                style={{
                  backgroundImage: `linear-gradient(to right, #ffffff 34.135%, ${card.tint} 100%)`,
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
                      <img src={card.photo} alt="" />
                      <img src={card.ring} alt="" className={styles.ring} />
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
