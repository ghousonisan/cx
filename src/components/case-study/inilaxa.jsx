import { InilaxaBrand } from "@/components/home/portfolio/shared";
import { Band, cs, Desktop, NextStep, Page, Phone, TopBar } from "./kit";
import styles from "./inilaxa.module.css";

const COLLECTIONS = [
  { name: "Anti Tarnish", image: "anti-tarnish" },
  { name: "Temple", image: "temple" },
  { name: "Hair Accessories", image: "hair" },
  { name: "Ethnic Wear", image: "ethnic" },
  { name: "Oxidised", image: "oxidised" },
];

const DETAILS = [
  ["Finish", "Anti-tarnish"],
  ["Shipping", "Free above a set order value"],
  ["Exchange", "Within 7 days"],
  ["Save", "Wishlist and bag"],
];

const STAGES = [
  { numeral: "i", title: "Order placed", icon: "mail" },
  { numeral: "ii", title: "Packed", icon: "package" },
  { numeral: "iii", title: "Handed to courier", icon: "truck" },
  { numeral: "iv", title: "Delivered", icon: "check" },
];

export default function InilaxaStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.hero}>
        <TopBar
          logo={<InilaxaBrand className={styles.logo} />}
          href="https://inilaxa.ciphermutex.com/"
          visit="Visit store"
          theme={styles}
        />
        <h1 data-play="mask">
          Timeless
          <br />
          <em>elegance in</em>
          <br />
          every you
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>
          A lookbook you can shop. Anti-tarnish jewellery, temple classics,
          ethnic wear and hair accessories.
        </p>
        <img data-play="lift" src={cs("inilaxa-cover.webp")} alt="Temple jewellery necklace on red silk" />
      </Band>

      <Band className={styles.idea}>
        <h2 data-play="wipe" style={{ "--d": "1.8s" }}>
          The photo speaks first.
          <br />
          The price speaks softly.
        </h2>
      </Band>

      <Band as="ul" data-each="curtain" style={{ "--gap": "0.18s" }} className={styles.collections}>
        {COLLECTIONS.map(({ name, image }) => (
          <li key={name}>
            <img src={cs(`inilaxa-${image}.webp`)} alt="" loading="lazy" />
            <h3>{name}</h3>
            <p>View collection</p>
          </li>
        ))}
      </Band>

      <section className={styles.product}>
        <img data-play="frame" src={cs("inilaxa-product.webp")} alt="Close view of a temple necklace" loading="lazy" />
        <div className={styles.productCopy}>
          <h2 data-play="mask">
            One piece,
            <br />
            one page.
          </h2>
          <p data-play="fade" style={{ "--wait": "0.3s" }}>
            Metal and finish, how to care for it, how it can be returned. Set
            like a caption in a magazine.
          </p>
          <dl data-each="wipe" style={{ "--wait": "0.2s", "--gap": "0.18s" }}>
            {DETAILS.map(([term, detail]) => (
              <div key={term}>
                <dt className={styles.italic}>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Band className={styles.store}>
        <h2 data-play="mask">The store, on every screen</h2>
        <Desktop src="inilaxa-desktop.webp" alt="Inilaxa store on a laptop" data-play="rise" className={styles.storeDesktop} />
        <Phone src="inilaxa-mobile.webp" alt="Inilaxa store on a phone" data-play="lift" style={{ "--wait": "0.35s" }} className={styles.storeMobile} />
      </Band>

      <Band className={styles.counter}>
        <header data-play="rise">
          <h2>Behind the counter</h2>
          <p>
            Orders, stock and customers in the shared store panel. Each new order
            also sends an email alert.
          </p>
        </header>
        <ol data-each="wipe" style={{ "--gap": "0.3s" }}>
          {STAGES.map(({ numeral, title, icon }) => (
            <li key={title}>
              <span className={styles.italic}>{numeral}</span>
              <h3>{title}</h3>
              <img src={cs(`icons/inilaxa-${icon}.svg`)} alt="" />
            </li>
          ))}
        </ol>
      </Band>

      <NextStep title="It completes your look." action="Discuss your store" play="wipe" theme={styles} />
    </Page>
  );
}
