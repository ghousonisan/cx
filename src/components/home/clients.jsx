import { asset } from "@/lib/assets";
import { Container } from "../ui";
import { Marquee, useIsMarqueeCopy } from "../marquee";
import styles from "./clients.module.css";

/**
 * Figma "logo scroll" — each client ships as one self-contained logo graphic
 * (mark + name baked together), exported straight from the design file.
 */
function Badge({ art, width, height, label, href }) {
  const isCopy = useIsMarqueeCopy();
  const img = (
    <img
      src={art}
      alt={label}
      className={styles.badge}
      style={{ width, height }}
    />
  );

  if (!href) return img;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.badgeLink}
      tabIndex={isCopy ? -1 : undefined}
    >
      {img}
    </a>
  );
}

/* Add `href` to a client to make its logo clickable; logos without one stay plain images. */
const clients = [
  {
    label: "Zaikhaa Restaurant",
    art: asset.zaikhaaFull,
    width: 132,
    height: 52,
    href: "https://zaikhaarestaurants.com/",
  },
  {
    label: "Nesswa",
    art: asset.nesswaLogo,
    width: 113,
    height: 56,
    href: "https://nesswaelitestore.com/",
  },
  { label: "Inilaxa", art: asset.inilaxaFull, width: 267, height: 52 },
  {
    label: "AK57",
    art: asset.ak57Full,
    width: 214,
    height: 56,
    href: "https://ak57.shop/",
  },
  {
    label: "Sakura Massage",
    art: asset.sakuraFull,
    width: 186,
    height: 52,
    href: "https://outcallmassagebysakura.com/",
  },
  { label: "Mukkani", art: asset.mukkaniFull, width: 131, height: 42 },
  {
    label: "Mother Terasa Group of Institutions",
    art: asset.motherTerasaGroupFull,
    width: 206,
    height: 52,
    href: "https://www.motherterasakalvi.com/",
  },
  {
    label: "Mother Terasa College of Physical Education",
    art: asset.motherTerasaPhysicalEducationFull,
    width: 173,
    height: 43,
    href: "https://physical.motherterasakalvi.com/",
  },
  { label: "AIR Trichy FM Rainbow 102.1", art: asset.fmRainbowFull, width: 41, height: 42 },
  {
    label: "Mother Terasa Matric Hr Sec School",
    art: asset.motherTerasaMatricFull,
    width: 185,
    height: 44,
    href: "https://school.motherterasakalvi.com/",
  },
  { label: "V Study Global", art: asset.vStudyGlobalFull, width: 67, height: 42 },
  {
    label: "Mother Terasa College of Agriculture & Horticulture",
    art: asset.motherTerasaAgricultureFull,
    width: 229,
    height: 40,
    href: "https://www.motherterasaagricollege.com/",
  },
  {
    label: "Mother Terasa College of Engineering and Technology",
    art: asset.motherTerasaEngineeringFull,
    width: 167,
    height: 42,
    href: "https://mtcet.in/",
  },
  { label: "SK Cabs", art: asset.skCabsFull, width: 159, height: 36 },
  {
    label: "Mother Terasa Institute of Paramedical Science",
    art: asset.motherTerasaParamedicalFull,
    width: 147,
    height: 42,
    href: "https://www.paramedical.motherterasakalvi.com/",
  },
  { label: "JK Homebakers", art: asset.jkHomebakersLogo, width: 42, height: 42 },
  {
    label: "Mother Terasa College of Physiotherapy",
    art: asset.motherTerasaPhysiotherapyFull,
    width: 149,
    height: 34,
    href: "https://physiotherapy.motherterasakalvi.com/",
  },
  {
    label: "Mother Terasa Naturopathy and Yoga Medical College",
    art: asset.motherTerasaNaturopathyFull,
    width: 169,
    height: 33,
    href: "https://yoga.motherterasakalvi.com/",
  },
];

export function Clients() {
  return (
    <section aria-labelledby="clients-heading" className={styles.section}>
      <Container className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="clients-heading" className={styles.title}>
            Selected clients and projects
          </h2>
          <p className={styles.subtitle}>
            Explore our work in education, retail
            <br />
            and local services.
          </p>
        </div>

        <Marquee
          duration={55}
          gap={67}
          className={styles.marquee}
          fadeColor="#ffffff"
        >
          {clients.map((client) => (
            <Badge key={client.label} {...client} />
          ))}
        </Marquee>
      </Container>
    </section>
  );
}
