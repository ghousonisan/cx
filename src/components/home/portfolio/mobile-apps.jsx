import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { CardLink, CategoryHeading, SampleTag, StatusChip } from "./shared";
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
        <article className={cx(styles.artGold, shared.hoverCard)}>
          <CardLink slug="art-gold" label="ART Jewellery case study" />
          <img src={art("ring-outer.svg")} alt="" className={styles.ringOuter} />
          <img src={art("ring-inner.svg")} alt="" className={styles.ringInner} />
          <div className={styles.artCopy}>
            <StatusChip className={styles.development}>In Development</StatusChip>
            <h3>ART Jewellery</h3>
            <p>Buy gold, sell gold and pay a monthly gold chit from one app.</p>
            <ul>
              {FEATURES.map((feature) => (
                <li key={feature}>
                  <img src={art("check-gold.svg")} alt="" />
                  {feature}
                </li>
              ))}
            </ul>
            <SampleTag small className={styles.artSample} />
          </div>
          <div className={styles.artScreens}>
            <img
              src={art("mock-art-chit.webp")}
              alt="ART Jewellery app: monthly gold chit, sample data"
              loading="lazy"
              className={cx(styles.chit, shared.lift)}
            />
            <img
              src={art("mock-art-buy.webp")}
              alt="ART Jewellery app: buy and sell gold, sample data"
              loading="lazy"
              className={cx(styles.buy, shared.lift)}
            />
          </div>
        </article>

        <article className={cx(styles.farm, shared.hoverCard)}>
          <div className={styles.farmCopy}>
            <StatusChip className={styles.farmChip}>Coming Soon</StatusChip>
            <h3>Farm to House</h3>
            <p>Fresh food from the farm, delivered to the door.</p>
          </div>
          <div className={styles.house}>
            <div className={cx(styles.houseInner, shared.lift)}>
              <img src={art("farm-house.webp")} alt="Fresh fruit and vegetables" loading="lazy" className={styles.housePhoto} />
              <img src={art("farm-roof.svg")} alt="" className={styles.roof} />
              <span className={styles.door}>
                <img src={art("icon-truck.svg")} alt="" />
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
