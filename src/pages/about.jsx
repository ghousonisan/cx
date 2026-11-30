import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/use-page-meta";
import { Container, PrimaryButton, SectionHeading,  } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import styles from "./about.module.css";

/* Hero — three concentric orbits carrying the tools we work with. */
const orbits = [
  {
    ring: asset.ellipse3,
    size: 226.82,
    logos: [
      { icon: asset.figmaLogomark, label: "Figma" },
      { icon: asset.miroLogomark, label: "Miro" },
      { icon: asset.sketchLogomark, label: "Sketch" },
      { icon: asset.illustrator, label: "Illustrator" },
      { icon: asset.photoshop, label: "Photoshop" },
      { icon: asset.canvaLogomark, label: "Canva" },
    ],
  },
  {
    ring: asset.ellipse4,
    size: 301.79,
    logos: [
      { icon: asset.appsCodingHtml5, label: "HTML5" },
      { icon: asset.appsCodingCss3, label: "CSS3" },
      { icon: asset.appsCodingJs, label: "JavaScript" },
      { icon: asset.logosNextjsOriginal, label: "Next.js" },
      { icon: asset.group, label: "React" },
      { icon: asset.codePenLogomark, label: "CodePen" },
    ],
  },
  {
    ring: asset.ellipse5,
    size: 386.7,
    logos: [
      { icon: asset.semrushLogomark, label: "Semrush" },
      { icon: asset.bufferLogomark, label: "Buffer" },
      { icon: asset.ahref, label: "Ahrefs" },
      { icon: asset.googleAds, label: "Google Ads" },
      { icon: asset.googleAnalyticsLogomark, label: "Google Analytics" },
      { icon: asset.mailchimpLogomark, label: "Mailchimp" },
    ],
  },
];

function Orbits() {
  return (
    <div className={styles.orbits}>
      {orbits.map((orbit) => (
        <div
          key={orbit.ring}
          className={styles.orbit}
          style={{ width: orbit.size, height: orbit.size }}
        >
          <img src={orbit.ring} alt="" className={styles.orbitRing} />
          {orbit.logos.map((logo, index) => {
            const angle = (index / orbit.logos.length) * 2 * Math.PI;
            const radius = orbit.size / 2;
            return (
              <span
                key={logo.label}
                className={styles.orbitLogo}
                style={{
                  left: `calc(50% + ${Math.cos(angle) * radius}px - 17px)`,
                  top: `calc(50% + ${Math.sin(angle) * radius}px - 17px)`,
                }}
              >
                <img src={logo.icon} alt={logo.label} />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

const metrics = [
  {
    value: "15+",
    label: "Projects Delivered",
    body: "From websites to Products, each project delivered with precision and purpose.",
  },
  {
    value: "98%",
    label: "Client Satisfaction",
    body: "Built on trust, communication, and solutions that truly meet business goals.",
  },
  {
    value: "8+",
    label: "Industries Served",
    body: "Partnering with businesses across diverse sectors to drive digital growth.",
  },
  {
    value: "3+",
    label: "Years of Experience",
    body: "Years spent helping businesses build, scale, and succeed through technology.",
  },
];

const differentiators = [
  {
    icon: asset.checkmarkBadge01,
    title: "Affordable, Without Cutting Corners",
    body: "High-quality technology made accessible to startups and growing businesses, not just enterprises with big budgets.",
  },
  {
    icon: asset.ticTacToe,
    title: "Strategy Before Code",
    body: "We start by understanding your business goals, not your feature list — every project begins with strategy.",
  },
  {
    icon: asset.autoConversations,
    title: "Built to Scale With You",
    body: "Every solution and service is engineered for future growth and development, so you won’t outgrow what we build.",
  },
  {
    icon: asset.layers01,
    title: "One Team, Every Solution",
    body: "Websites, apps, CRM, ERP and automation — one partner across your entire digital stack, not a patchwork of vendors.",
  },
];

const growth = [
  {
    title: "Build a strong digital presence",
    body: "Build a strong and professional digital presence that reflects your brand identity and connects with your target audience.",
    caption: "Increased by 12% This Month",
    stats: [{ label: "Total Visitors", value: "980" }],
  },
  {
    title: "Reach more customers online",
    body: "Expand your reach across digital channels, connect with the right audience, and turn potential customers into loyal clients.",
    caption: "Across every channel",
    stats: [
      { label: "New Leads", value: "500+" },
      { label: "Bookings", value: "3K+" },
      { label: "Orders", value: "1K+" },
      { label: "Reach", value: "1k+" },
    ],
  },
  {
    title: "Automate business processes",
    body: "Simplify repetitive tasks with smart automation to save time, reduce manual effort, and streamline your business operations.",
    caption: "Developers Meet",
    stats: [
      { label: "Invite Send", value: "—", icon: asset.userRoundPlus },
      { label: "Dates Booked", value: "—", icon: asset.appointment02 },
    ],
  },
  {
    title: "Increase brand visibility",
    body: "Boost your brand’s visibility across digital platforms, reach the right audience, and build lasting brand recognition.",
    caption: "Social Media Management",
    stats: [
      { label: "New Connections", value: "50+" },
      { label: "Total Views", value: "100K+" },
      { label: "Video Shares", value: "—" },
    ],
  },
  {
    title: "Generate measurable business results",
    body: "Track key performance metrics, measure your growth, and make data-driven decisions that deliver tangible business outcomes.",
    caption: "Key Performance Indicators",
    stats: [
      { label: "Total Revenue", value: "₹43,333", icon: asset.walletMinimal },
      { label: "New Customers", value: "345", icon: asset.users },
      { label: "Conversion Rate", value: "8.94%", icon: asset.chartUp },
    ],
  },
];

const builds = [
  {
    icon: asset.webDesign02,
    title: "Websites and Apps",
    body: "Clean, responsive websites designed to represent your brand clearly across every device.",
  },
  {
    icon: asset.code,
    title: "Custom Software Solutions",
    body: "Software engineered from the ground up to match your business’s unique needs and processes.",
  },
  {
    icon: asset.database,
    title: "CRM & ERP Systems",
    body: "One connected system to manage customer relationships and business operations efficiently.",
  },
  {
    icon: asset.artificialIntelligence06,
    title: "AI-Powered Automation",
    body: "AI automation that streamlines repetitive workflows, saving time and reducing human error.",
  },
  {
    icon: asset.marketing,
    title: "Digital Marketing Campaigns",
    body: "Data-driven marketing strategies that help you reach the right audience and grow steadily.",
  },
  {
    icon: asset.paintBoard,
    title: "Branding-Creative Designs",
    body: "Brand identities crafted to reflect who you are and make a lasting impression on customers.",
  },
];

export default function AboutPage() {
  usePageMeta(
    "About Us",
    "From websites to automation, we combine strategy and innovation to help you establish a stronger digital presence and run a smarter business.",
  );

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.heroInner}>
          <div className={styles.copy}>
            <span className={styles.pill}>About Us</span>
            <h1 className={styles.title}>
              We build technology that moves{" "}
              <span className={styles.accent}>Businesses forward</span>
            </h1>
            <p className={styles.subtitle}>
              From websites to automation, we combine strategy and innovation to
              help you establish a stronger digital presence and run a smarter
              business.
            </p>
            <PrimaryButton to="/contact" className={styles.heroCta}>
              Start a Project
            </PrimaryButton>
          </div>

          <Orbits />
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title={
              <>
                Everything we create is designed with{" "}
                <span className={styles.accent}>growth in mind.</span>
              </>
            }
            subtitle="From startups to growing enterprises, our work speaks through the numbers behind it."
            className={styles.centeredHeading}
          />

          <dl className={styles.metrics}>
            {metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <dt className={styles.metricValue}>{metric.value}</dt>
                <dd className={styles.metricBody}>
                  <span className={styles.metricLabel}>{metric.label}</span>
                  <span className={styles.metricNote}>{metric.body}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container className={styles.stack}>
          <SectionHeading
            title="Built Different, Built for You"
            subtitle="From first idea to final launch and beyond, we stay with you at every step."
            className={styles.centeredHeading}
          />

          <ul className={styles.cards}>
            {differentiators.map((item) => (
              <li key={item.title} className={styles.diffCard}>
                <span className={styles.diffIcon}>
                  <img src={item.icon} alt="" />
                </span>
                <div className={styles.cardText}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardBody}>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title="We Focus on Your Digital Growth"
            subtitle="We believe technology should simplify business operations and create opportunities for growth."
            className={styles.centeredHeading}
          />

          <ul className={styles.growthList}>
            {growth.map((panel, index) => (
              <li
                key={panel.title}
                className={cx(
                  styles.growthRow,
                  index % 2 === 1 && styles.growthRowReverse,
                )}
              >
                <div className={styles.growthPanel}>
                  <p className={styles.growthCaption}>{panel.caption}</p>
                  <ul className={styles.growthStats}>
                    {panel.stats.map((stat) => (
                      <li key={stat.label} className={styles.growthStat}>
                        {stat.icon ? <img src={stat.icon} alt="" /> : null}
                        <span className={styles.growthStatText}>
                          <span className={styles.growthStatValue}>
                            {stat.value}
                          </span>
                          <span className={styles.growthStatLabel}>
                            {stat.label}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.growthText}>
                  <h3 className={styles.growthTitle}>{panel.title}</h3>
                  <p className={styles.growthBody}>{panel.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container className={styles.stack}>
          <SectionHeading
            title="What We Build"
            subtitle="Solutions that help businesses grow and succeed — every one designed with performance, scalability, and user experience in mind."
            className={styles.centeredHeading}
          />

          <ul className={cx(styles.cards, styles.buildGrid)}>
            {builds.map((item) => (
              <li key={item.title} className={styles.buildCard}>
                <img src={item.icon} alt="" />
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaPanel
        title="Your Next Digital Move Starts Here."
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
      />
    </>
  );
}
