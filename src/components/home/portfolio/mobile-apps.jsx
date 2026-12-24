import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { CardLink, CategoryHeading, StatusChip } from "./shared";
import shared from "./shared.module.css";
import styles from "./mobile-apps.module.css";

const FEATURES = ["Buy gold", "Sell gold", "Gold chit", "Team dashboard"];

export function MobileApps() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <CategoryHeading title="Mobile Apps">
        Apps for customers on the phone, with a dashboard for the team behind
        them.
      </CategoryHeading>

      <div className={styles.cards}>
        <article data-scene className={cx(styles.artGold, shared.hoverCard)}>
          <CardLink slug="art-gold" label="ART Jewellery case study" />
          <img src={art("ring-outer.svg")} alt="" data-move="halo" className={styles.ringOuter} style={{ "--wait": "0.2s" }} />
          <img src={art("ring-inner.svg")} alt="" data-move="halo" className={styles.ringInner} />
          <div data-move="fade" className={styles.artCopy}>
            <StatusChip className={styles.development}>In Development</StatusChip>
            <h3>ART Jewellery</h3>
            <p>Buy gold, sell gold and pay a monthly gold chit from one app.</p>
            <ul>
              {FEATURES.map((feature, index) => (
                <li key={feature}>
                  <img src={art("check-gold.svg")} alt="" data-move="tick" style={{ "--wait": `${0.7 + index * 0.15}s` }} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.artScreens}>
            <img
              src={art("mock-art-chit.webp")}
              alt="ART Jewellery app: monthly gold chit, sample data"
              loading="lazy"
              data-move="fan"
              className={cx(styles.chit, shared.lift)}
              style={{ "--side": -1, "--wait": "0.3s" }}
            />
            <img
              src={art("mock-art-buy.webp")}
              alt="ART Jewellery app: buy and sell gold, sample data"
              loading="lazy"
              data-move="fan"
              className={cx(styles.buy, shared.lift)}
              style={{ "--side": 1, "--wait": "0.3s" }}
            />
          </div>
        </article>

        <article data-scene className={cx(styles.farm, shared.hoverCard)}>
          <div data-move="fade" className={styles.farmCopy}>
            <StatusChip className={styles.farmChip}>Coming Soon</StatusChip>
            <h3>Farm to House</h3>
            <p>Fresh food from the farm, delivered to the door.</p>
          </div>
          <div className={styles.house}>
            <div className={cx(styles.houseInner, shared.lift)}>
              <img src={art("farm-house.webp")} alt="Fresh fruit and vegetables" loading="lazy" data-move="walls" className={styles.housePhoto} style={{ "--wait": "0.2s" }} />
              <img src={art("farm-roof.svg")} alt="" data-move="roof" className={styles.roof} style={{ "--wait": "0.75s" }} />
              <span data-move="door" className={styles.door} style={{ "--wait": "1.35s" }}>
                <img src={art("icon-truck.svg")} alt="" data-move="drive" style={{ "--wait": "1.7s" }} />
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
