import { Ak57Brand } from "@/components/home/portfolio/shared";
import { cx } from "@/lib/cx";
import { Band, cs, Desktop, NextStep, Page, Phone, TopBar } from "./kit";
import styles from "./ak57.module.css";

const TICKER = ["Shirt", "Veshti", "Combo", "Festive", "Single piece", "Full bundle"];

const BUNDLE = ["#c98bb5", "#e3be4c", "#8fb27c", "#a58bcb", "#f0d488", "#e8e6e0", "#e5a9b4", "#9cc7d8", "#c98c62"];

const TIERS = [
  { range: "10 to 49", name: "Starter", style: { "--dw": "calc(640 * var(--u))", "--nw": "calc(296 * var(--u))", "--tb": "#0e0e0e", "--tf": "#ffffff" } },
  { range: "50 to 199", name: "Most popular", style: { "--dw": "calc(980 * var(--u))", "--nw": "calc(334 * var(--u))", "--tb": "#f5f011", "--tf": "#0e0e0e" } },
  { range: "200+", name: "Dealer", style: { "--dw": "100%", "--nw": "100%", "--tb": "#0e0e0e", "--tf": "#f5f011" } },
];

const COLOURS = [
  { name: "Magenta Gold", colour: "#c98bb5" },
  { name: "Gold Tissue", colour: "#e3be4c" },
  { name: "Green Tissue", colour: "#8fb27c" },
  { name: "Violet Tissue", colour: "#a58bcb" },
  { name: "Gold", colour: "#f0d488" },
  { name: "Butta Gold", colour: "#f2e2a8" },
  { name: "Silver Tissue", colour: "#e8e6e0" },
  { name: "Pink Tissue", colour: "#e5a9b4" },
  { name: "Blue Tissue", colour: "#9cc7d8" },
  { name: "Copper Tissue", colour: "#c98c62" },
];

export default function Ak57Study() {
  return (
    <Page className={styles.page}>
      <Band className={styles.hero}>
        <span className={styles.watermark} aria-hidden="true">AK57</span>
        <TopBar
          logo={<Ak57Brand className={styles.logo} />}
          href="https://ak57.shop/"
          visit="Visit ak57.shop"
          theme={styles}
        />
        <h1 data-each="slam" style={{ "--gap": "0.2s" }}>
          <span>Dress sharp.</span>
          <span>Pay wholesale.</span>
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>
          One store in Dindigul that sells a single shirt and veshti set to a
          customer, and two hundred of them to a shop.
        </p>
        <div className={styles.sun}>
          <img data-play="sway" src={cs("ak57-shirts.webp")} alt="AK57 shirts on a rail" />
        </div>
      </Band>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.track}>
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy}>
              {TICKER.map((word) => (
                <li key={word}>{word.toUpperCase()}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className={styles.buyers}>
        <div className={styles.retail}>
          <h2 data-play="stamp">
            <span className={styles.number}>1</span> <span className={styles.word}>Piece</span>
          </h2>
          <p data-play="fade" style={{ "--wait": "0.3s" }}>
            Pick a colour, pick a size from S to XXL, add to bag. Free delivery
            and an easy exchange.
          </p>
          <div className={cx(styles.cloth, styles.gold)} style={{ "--c": "#f0d488" }} />
          <Phone src="ak57-mobile.webp" alt="AK57 store on a phone" data-play="rise" className={styles.phone} />
        </div>
        <div className={styles.wholesale}>
          <h2 data-play="stamp" style={{ "--wait": "0.25s" }}>
            <span className={styles.number}>200</span> <span className={styles.word}>Pieces</span>
          </h2>
          <p data-play="fade" style={{ "--wait": "0.5s" }}>
            Send one enquiry, mix sizes and colours, get a wholesale price by
            quantity.
          </p>
          <div data-each="unroll" style={{ "--gap": "0.08s" }} className={styles.bundles}>
            {BUNDLE.map((colour) => (
              <div key={colour} className={styles.cloth} style={{ "--c": colour }} />
            ))}
          </div>
        </div>
      </section>

      <Band className={styles.module}>
        <h2 data-play="slam">
          The notebook
          <br />
          became a module.
        </h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          Wholesale orders were noted down by hand. In the new admin panel every
          enquiry has a shop, a quantity, a colour and a stage.
        </p>
        <img data-play="unfold" src={cs("ak57-admin.webp")} width={2400} height={1572} alt="AK57 store admin panel, sample data" loading="lazy" />
      </Band>

      <Band className={styles.ladder}>
        <h2 data-play="slam">Buy more, climb higher.</h2>
        <ol data-each="wipe" style={{ "--gap": "0.3s" }}>
          {TIERS.map(({ range, name, style }) => (
            <li key={name} style={style}>
              <b>{range}</b>
              <span>
                <strong>{name.toUpperCase()}</strong>
                pieces
              </span>
            </li>
          ))}
        </ol>
      </Band>

      <section className={styles.colours}>
        <h2 data-play="slam">
          Shop by colour,
          <br />
          not by code.
        </h2>
        <ul data-each="unroll" className={styles.strips}>
          {COLOURS.map(({ name, colour }) => (
            <li key={name} className={styles.cloth} style={{ "--c": colour }}>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.store}>
        <Desktop src="ak57-desktop.webp" alt="AK57 store on a laptop" data-play="from-left" className={styles.storeDesktop} />
        <Phone src="ak57-mobile.webp" alt="AK57 store on a phone" data-play="from-right" style={{ "--wait": "0.25s" }} className={styles.storeMobile} />
      </section>

      <NextStep title="Sell one. Sell two hundred." action="Discuss your store" play="slam" theme={styles} />
    </Page>
  );
}
