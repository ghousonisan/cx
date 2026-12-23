import { SampleTag } from "@/components/home/portfolio/shared";
import { cx } from "@/lib/cx";
import { useStartProject } from "@/lib/start-project";
import { Band, cs, Desktop, kit, NextStep, Phone, TopBar } from "./kit";
import styles from "./nesswa.module.css";

/** Dish photos used on the packs, by number. */
const FAN = [
  { colour: "#d9772f", dish: 1 },
  { colour: "#3b9c94", dish: 2 },
  { colour: "#c9307a", dish: 3 },
  { colour: "#e6a93a", dish: 4 },
  { colour: "#4b5a2a", dish: 2 },
];

const AISLES = [
  { name: "Masalas", colour: "#b8322f", pack: { colour: "#d9772f", dish: 1 } },
  { name: "Powders", colour: "#e9b450", text: "#1e1a4b", pack: { colour: "#c22a2a", dish: 4 } },
  { name: "Pickles", colour: "#3e7a48", pack: { colour: "#8c2f1b", dish: 2 } },
  { name: "Tea and Coffee", colour: "#7a4b2a", pack: { colour: "#ede6d6", dish: 4 } },
  { name: "Ghee and Gravy", colour: "#de77a6", text: "#1e1a4b", pack: { colour: "#e6c23a", dish: 3 } },
];

const JARS = [
  { name: "WhatsApp", icon: "message-circle", colour: "#3e7a48", text: "#fdf5e2" },
  { name: "Phone", icon: "phone", colour: "#e9b450" },
  { name: "Shop", icon: "shopping-bag", colour: "#de77a6" },
];

const SHELF = ["#d9772f", "#c22a2a", "#4b5a2a", "#c9307a", "#3b9c94", "#e6a93a", "#8c2f1b", "#7a4b2a", "#de77a6"].map(
  (colour, index) => ({ colour, dish: [4, 1, 2][index % 3] }),
);

function Pouch({ colour, dish }) {
  return (
    <div className={styles.pouch} style={{ "--c": colour }}>
      <img src={cs(`dish-${dish}.webp`)} alt="" loading="lazy" />
      <img src={cs("nesswa-logo.webp")} alt="" className={styles.pouchLogo} />
    </div>
  );
}

export default function NesswaStudy() {
  const { openModal } = useStartProject();

  return (
    <div className={cx(kit.page, styles.page)}>
      <TopBar
        logo={<img src={cs("nesswa-logo.webp")} width={500} height={248} alt="Nesswa" />}
        href="https://nesswaelitestore.com/"
        visit="Visit nesswaelitestore.com"
        theme={styles}
      />
      <Band className={styles.hero}>
        <p lang="ta" className={styles.tamil}>வீட்டுச் சுவை</p>
        <h1>
          Every spoon tastes <em>like home.</em>
        </h1>
        <p className={styles.lead}>
          An online store for South Indian masalas, powders, pickles, coffee and
          ghee.
        </p>
        <div aria-hidden="true">
          <img src={cs("nesswa-tower.svg")} alt="" className={styles.tower} />
          <img src={cs("nesswa-tower.svg")} alt="" className={styles.tower} />
          <img src={cs("nesswa-tower.svg")} alt="" className={cx(styles.tower, styles.outer)} />
          <img src={cs("nesswa-tower.svg")} alt="" className={cx(styles.tower, styles.outer)} />
          <span className={styles.sun} />
        </div>
        <div className={styles.fan}>
          {FAN.map((pack) => (
            <Pouch key={pack.colour} {...pack} />
          ))}
        </div>
      </Band>

      <Band className={styles.aisles}>
        <h2>Pick your aisle</h2>
        <p>
          The store is laid out like a shop. Each shelf has its own colour, so
          people find it again.
        </p>
        <ul>
          {AISLES.map(({ name, colour, text, pack }) => (
            <li key={name} className={styles.aisle} style={{ "--c": colour, "--tx": text }}>
              <h3>{name}</h3>
              <Pouch {...pack} />
            </li>
          ))}
        </ul>
      </Band>

      <Band className={styles.store}>
        <h2>
          From the shelf
          <br />
          to the cart.
        </h2>
        <p>
          Shop by aisle, open a pack, add it. Free shipping, offers and the
          wholesale enquiry sit where people look for them.
        </p>
        <Desktop src="nesswa-desktop.webp" alt="Nesswa store on a laptop" className={styles.storeDesktop} />
        <Phone src="nesswa-mobile.webp" alt="Nesswa store on a phone" className={styles.storeMobile} />
      </Band>

      <Band className={styles.orders}>
        <h2>
          Three ways to order,
          <br />
          one place to see them.
        </h2>
        <ul className={styles.jars}>
          {JARS.map(({ name, icon, colour, text }) => (
            <li key={name} style={{ "--c": colour, "--tx": text }}>
              <img src={cs(`icons/nesswa-${icon}.svg`)} alt="" />
              {name}
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 660 112" preserveAspectRatio="none" fill="none" stroke="#1e1a4b" strokeWidth="3" className={styles.flow} aria-hidden="true">
          <path d="M1.5 0C1.5 60 330 40 330 112M330 0V112M658.5 0C658.5 60 330 40 330 112" vectorEffect="non-scaling-stroke" />
        </svg>
        <SampleTag small />
        <img src={cs("nesswa-orders.webp")} width={2080} height={1260} alt="Store panel listing every order, sample data" loading="lazy" className={styles.panel} />
      </Band>

      <Band className={styles.wholesale}>
        <h2>
          Retail pack.
          <br />
          Wholesale sack.
        </h2>
        <p>
          Wholesale and white label buyers get their own enquiry route, separate
          from the retail cart.
        </p>
        <button type="button" onClick={openModal} className={styles.pill}>Wholesale and white label</button>
        <div aria-hidden="true">
          <img src={cs("nesswa-tower-gold.svg")} alt="" className={styles.goldTower} />
          <img src={cs("nesswa-tower-gold.svg")} alt="" className={styles.goldTower} />
        </div>
        <div className={styles.shelf} aria-hidden="true">
          {SHELF.map((pack) => (
            <Pouch key={pack.colour} {...pack} />
          ))}
        </div>
      </Band>

      <NextStep
        title={
          <>
            Have a shop that
            <br />
            deserves a bazaar?
          </>
        }
        action="Discuss your store"
        theme={styles}
      />
    </div>
  );
}
