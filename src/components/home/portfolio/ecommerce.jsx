import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import {
  Action,
  Ak57Brand,
  BrowserFrame,
  CaseStudyAction,
  CardLink,
  CategoryHeading,
  Copy,
  CroppedLogo,
  InilaxaBrand,
  PhoneFrame,
  StatusChip,
} from "./shared";
import shared from "./shared.module.css";
import styles from "./ecommerce.module.css";

/** One client store: brand, one line about it, and its two screens, which come in by `moves`. */
function StoreCard({ name, brand, sector, title, tone, slug, href, images, moves, className }) {
  return (
    <article data-scene className={cx(styles.card, shared.hoverCard, className)}>
      <CardLink slug={slug} />
      <div data-move="fade" className={styles.copy}>
        {brand}
        <p className={styles.sector}>{sector}</p>
        <h3>{title}</h3>
        <div className={styles.actions}>
          <CaseStudyAction slug={slug} tone={tone}>View Case Study</CaseStudyAction>
          <Action href={href} tone={tone}>
            <Copy wide="Visit Live Store" narrow="Live Store" />
          </Action>
        </div>
      </div>
      <div className={styles.visual}>
        <BrowserFrame
          src={`${images}-desktop.webp`}
          alt={`${name} store on a laptop`}
          className={cx(styles.desktop, shared.lift)}
          data-move={moves[0]}
          style={{ "--wait": "0.1s" }}
        />
        <PhoneFrame
          src={`${images}-mobile.webp`}
          alt={`${name} store on a phone`}
          className={cx(styles.mobile, shared.lift)}
          data-move={moves[1]}
          style={{ "--wait": "0.35s" }}
        />
      </div>
    </article>
  );
}

export function Ecommerce() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <CategoryHeading title="E-Commerce Experiences">
        We create online shopping experiences that bring brands closer to
        their customers and simplify digital commerce.
      </CategoryHeading>

      <div className={styles.showcase}>
        <StoreCard
          name="Nesswa"
          brand={<CroppedLogo src="logo-nesswa.webp" alt="Nesswa" className={styles.nesswaLogo} />}
          sector="Masalas, Powders and Pickles"
          title="A spice bazaar you can walk through, aisle by aisle."
          tone="indigo"
          slug="nesswa"
          href="https://nesswaelitestore.com/"
          images="nesswa"
          moves={["aisle", "rise"]}
          className={styles.nesswa}
        />
        <StoreCard
          name="AK57"
          brand={<Ak57Brand className={styles.ak57Brand} />}
          sector="Men’s Shirts and Veshtis"
          title="One set or two hundred, from the same store."
          tone="ink"
          slug="ak57"
          href="https://ak57.shop/"
          images="ak57"
          moves={["slam", "slam"]}
          className={styles.ak57}
        />
        <StoreCard
          name="Inilaxa"
          brand={<InilaxaBrand className={styles.inilaxaBrand} />}
          sector="Jewellery and Ethnic Wear"
          title="A jewellery store that reads like a lookbook."
          tone="cream"
          slug="inilaxa"
          href="https://inilaxa.ciphermutex.com/"
          images="inilaxa"
          moves={["page", "page"]}
          className={styles.inilaxa}
        />

        <article data-scene className={cx(styles.card, styles.arugamanga)}>
          <img src={art("arugamanga.webp")} alt="" loading="lazy" data-move="ripen" className={styles.mangoes} />
          <div data-move="fade" className={styles.arugamangaCopy} style={{ "--wait": "0.3s" }}>
            <StatusChip dot="dot-orange.svg" className={styles.soon}>Coming Soon</StatusChip>
            <h3>Arugamanga</h3>
            <p>
              <Copy
                wide="A mango store with its opening page ready. The full story comes after launch."
                narrow="A new online store is taking shape."
              />
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

const CHECKS = [
  { text: "Handle every order in one place", wideOnly: true },
  { text: "An email for each new order" },
  { text: "Add a POS or other software later" },
];

export function StoreDashboard() {
  return (
    <div className={styles.dashboardWrap}>
      <section className={cx(shared.wrap, styles.dashboard)}>
        <CategoryHeading
          big
          title={
            <>
              One dashboard <br />
              runs the store.
            </>
          }
        >
          Orders, stock and customers in one place. The same panel works on a
          laptop and on a phone.
        </CategoryHeading>

        <div data-scene className={styles.stage}>
          <img
            src={art("mock-store.webp")}
            alt="Store admin orders list on a laptop, sample data"
            loading="lazy"
            data-move="lid"
            className={styles.stageDesktop}
          />
          <img
            src={art("mock-store-mobile.webp")}
            alt="The same orders list on a phone"
            loading="lazy"
            data-move="rise"
            className={styles.stageMobile}
            style={{ "--wait": "0.7s" }}
          />
          <div data-move="ding" className={styles.alert} style={{ "--wait": "2s" }}>
            <span className={styles.alertIcon}>
              <img src={art("icon-mail.svg")} alt="" data-move="ring" style={{ "--wait": "3s" }} />
            </span>
            <p>
              <b>New order received</b>
              <span>Email sent to the store owner</span>
            </p>
          </div>
        </div>

        <div data-scene className={styles.checks}>
          <ul>
            {CHECKS.map(({ text, wideOnly }, index) => (
              <li
                key={text}
                data-move="fade"
                className={wideOnly ? styles.wideOnly : undefined}
                style={{ "--wait": `${index * 0.2}s` }}
              >
                <img src={art("check-green.svg")} alt="" data-move="tick" style={{ "--wait": `${0.3 + index * 0.2}s` }} />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
