import { asset } from "@/lib/assets";
import { Container, SectionHeading } from "../ui";
import { Marquee } from "../marquee";
import styles from "./testimonials.module.css";

const testimonials = [
  {
    title: "From Confusion to Clarity",
    quote:
      "The new design made our platform simpler, more intuitive, and easier to navigate. Our customers can now find what they need with less effort, creating a much smoother experience.",
    name: "Aravind",
    role: "Manager @Zaikhaa",
    avatar: asset.ellipse14,
  },
  {
    title: "From Reach to Real Results",
    quote:
      "Their digital marketing strategy helped us reach the right audience and build stronger engagement. We now have a clearer brand presence and more meaningful customer interactions.",
    name: "Arun",
    role: "Manager @Mukkani",
    avatar: asset.ellipse14,
  },
  {
    title: "From Hidden to Highly Visible",
    quote:
      "Our online visibility has improved with a focused search strategy. We’re connecting with more relevant audiences and attracting better-qualified visitors to our website.",
    name: "Santhiya K",
    role: "MTGI",
    avatar: asset.ellipse15,
  },
  {
    title: "From Idea to Digital Experience",
    quote:
      "The team transformed our vision into a polished, responsive digital product. The experience feels seamless across devices, and the entire development process was well structured.",
    name: "Prabhu",
    role: "Manager @Mukkani",
    avatar: asset.ellipse15,
  },
  {
    title: "From Manual Work to Smart Systems",
    quote:
      "Their custom solution streamlined our everyday operations and reduced repetitive tasks. Our workflows are more efficient, and the system is built to grow alongside our business.",
    name: "Santhiya K",
    role: "Manager @Mukkani",
    avatar: asset.ellipse15,
  },
  {
    title: "From Ordinary to Unforgettable",
    quote:
      "They gave our brand a more distinctive and consistent visual identity. Every design feels purposeful, professional, and aligned with the way we want our business to be perceived.",
    name: "Santhiya K",
    role: "Manager @Mukkani",
    avatar: asset.ellipse15,
  },
];

export function Testimonials() {
  return (
    <section className={styles.section}>
      <Container className={styles.headingWrap}>
        <SectionHeading
          eyebrow={
            <span className={styles.eyebrowPill}>
              <span className={styles.eyebrowText}>Real Experiences</span>
            </span>
          }
          title="Client Stories, Real Impact."
          subtitle="Real experiences from clients who partnered with CipherMuteX to transform their digital presence, streamline their operations, and accelerate growth."
          className={styles.heading}
        />
      </Container>

      <Container>
        <Marquee duration={60} gap={20} fadeColor="#ffffff" className={styles.marquee}>
          {testimonials.map((item, index) => (
            <figure key={`${item.name}-${index}`} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.cardTitleGroup}>
                  <span aria-hidden className={styles.quoteMark}>
                    “
                  </span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                </div>
                <blockquote className={styles.quote}>{item.quote}</blockquote>
              </div>

              <figcaption className={styles.person}>
                <img src={item.avatar} alt="" className={styles.avatar} />
                <span className={styles.personText}>
                  <span className={styles.personName}>{item.name}</span>
                  <span className={styles.personRole}>{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
