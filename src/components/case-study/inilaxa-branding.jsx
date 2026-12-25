import { Link } from "react-router-dom";

import { cx } from "@/lib/cx";
import { Band, cs, kit, Page, TopBar } from "./kit";
import styles from "./inilaxa-branding.module.css";

const REASONS = [
  { title: "Balance", text: "The left and right halves mirror each other, so it suits both men and women." },
  { title: "Movement", text: "The long curves flow outward, like fabric or a chain in motion." },
  { title: "Sparkle", text: "A small diamond sits at the centre, where the curves meet." },
];

const COLOURS = [
  { name: "Chocolate Brown", value: "#441F11", fill: "#441f11", logo: "brand-logo.svg" },
  { name: "Warm Beige", value: "#F3DEBC", fill: "#f3debc", logo: "brand-logo-dark.svg" },
  { name: "Belgium Chocolate", value: "Gradient, #F4DEBA to #C3996B", fill: "var(--metal)", logo: "brand-logo-dark.svg" },
];

const PACKS = [
  { name: "Gift box and wrapping paper", image: "box", className: styles.box },
  { name: "Shopping bag", image: "bag", className: styles.bag },
  { name: "Courier pouch", image: "pouch", className: styles.pouch },
  { name: "Thank you card", image: "thankyou", className: styles.thanks },
];

const CARDS = ["bracelet", "ring", "necklace", "earrings", "set"];

export default function InilaxaBrandingStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.cover}>
        <TopBar theme={styles} />
        <h1 data-play="mask">
          One mark,
          <br className={kit.wide} /> from box
          <br className={kit.wide} /> to bracelet
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>
          The logo, colours, type and packaging for Inilaxa, a jewellery and
          clothing brand.
        </p>
        <img data-play="sparkle" src={cs("brand-symbol.svg")} width={730} height={657} alt="Inilaxa symbol" />
      </Band>

      <img data-play="frame" src={cs("brand-campaign.webp")} width={2200} height={1238} alt="Inilaxa campaign picture" className={cx(styles.photo, styles.campaign)} />

      <Band className={styles.mark}>
        <img data-play="part" src={cs("brand-symbol-dark.svg")} width={480} height={432} alt="" loading="lazy" />
        <div className={styles.reasons}>
          <h2 data-play="mask">Why the mark looks this way</h2>
          <ul data-each="wipe" style={{ "--gap": "0.25s" }}>
            {REASONS.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <section data-each="unroll" style={{ "--gap": "0.2s" }} className={styles.colours} aria-label="Colours">
        {COLOURS.map(({ name, value, fill, logo }) => (
          <div key={name} className={styles.colour} style={{ "--c": fill }}>
            <img src={cs(logo)} width={200} height={141} alt="" loading="lazy" />
            <div>
              <h3>{name}</h3>
              <p>{value}</p>
            </div>
          </div>
        ))}
      </section>

      <Band className={styles.type}>
        <h2 data-play="mask">Two typefaces</h2>
        <div data-each="wipe" style={{ "--gap": "0.35s", "--d": "1.6s" }} className={styles.faces}>
          <div>
            <img src={cs("type-candara.svg")} width={400} height={64} alt="Candara" loading="lazy" className={styles.name} />
            <img src={cs("type-candara-letters.svg")} width={480} height={166} alt="Candara alphabet and numerals" loading="lazy" className={styles.letters} />
            <p>For branding and everyday reading.</p>
          </div>
          <div>
            <img src={cs("type-corsiva.svg")} width={500} height={70} alt="Monotype Corsiva" loading="lazy" className={styles.name} />
            <img src={cs("type-corsiva-letters.svg")} width={500} height={167} alt="Monotype Corsiva alphabet and numerals" loading="lazy" className={styles.letters} />
            <p>For taglines and small notes.</p>
          </div>
        </div>
      </Band>

      <section className={styles.pack} aria-label="Packaging">
        {PACKS.map(({ name, image, className }) => (
          <figure key={image} data-play="curtain" className={className}>
            <img src={cs(`brand-${image}.webp`)} alt={`Inilaxa ${name.toLowerCase()}`} loading="lazy" className={styles.photo} />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </section>

      <Band className={styles.cards}>
        <h2 data-play="mask">A card for every piece</h2>
        <ul data-each="deal" style={{ "--gap": "0.14s" }}>
          {CARDS.map((image) => (
            <li key={image}>
              <img src={cs(`brand-${image}.webp`)} alt={`Inilaxa ${image} card`} loading="lazy" />
            </li>
          ))}
        </ul>
      </Band>

      <section className={cx(kit.cta, styles.cta)}>
        <h2 data-play="part">See the brand in its store</h2>
        <Link data-play="pop" style={{ "--wait": "0.35s" }} to="/case-studies/inilaxa" className={styles.link}>
          Open the Inilaxa store page
        </Link>
      </section>
    </Page>
  );
}
