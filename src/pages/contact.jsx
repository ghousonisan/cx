import { asset } from "@/lib/assets";
import { site } from "@/lib/site";
import { usePageMeta } from "@/lib/use-page-meta";
import { ContactForm } from "@/components/contact-form";
import { CtaPanel } from "@/components/cta-panel";
import { useScheduleCall } from "@/components/schedule-call";
import styles from "./contact.module.css";

const details = [
  {
    icon: asset.mail01,
    label: "Mail Us",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: asset.call02,
    label: "Call Us",
    value: site.phone,
    href: `tel:${site.phone.replace(/\s/g, "")}`,
  },
  {
    icon: asset.location01,
    label: "Address",
    value:
      "1st Floor, JC Tower, Karur Bypass Rd, Annamalai Nagar, Tiruchirappalli - 620018.",
  },
];

export default function ContactPage() {
  const { openScheduleCall } = useScheduleCall();
  usePageMeta(
    "Contact Us",
    "Let’s work together to transform your vision into innovative digital experiences that make a lasting impact.",
  );

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <div className={styles.headings}>
              <h1 className={styles.title}>Let’s Build Something Great</h1>
              <p className={styles.subtitle}>
                Let’s work together to transform your vision into innovative
                digital experiences that make a lasting impact.
              </p>
            </div>

            <ul className={styles.details}>
              {details.map((detail) => (
                <li key={detail.label} className={styles.detail}>
                  <span className={styles.detailIcon}>
                    <img src={detail.icon} alt="" />
                  </span>
                  <span className={styles.detailText}>
                    <span className={styles.detailLabel}>{detail.label}</span>
                    {detail.href ? (
                      <a href={detail.href} className={styles.detailValue}>
                        {detail.value}
                      </a>
                    ) : (
                      <span className={styles.detailValue}>{detail.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </div>
      </section>

      <CtaPanel
        compact
        topGap={40}
        title="Wanna Schedule a Meet"
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
        action="Book a Call"
        onAction={openScheduleCall}
      />
    </>
  );
}
