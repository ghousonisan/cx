import { Link } from "react-router-dom";

import { cx } from "@/lib/cx";
import { art, COLLEGES, SITES } from "@/lib/portfolio-content";
import {
  Action,
  BrowserFrame,
  CardLink,
  CategoryHeading,
  Copy,
  PhoneFrame,
  StatusChip,
  Tiles,
} from "./shared";
import shared from "./shared.module.css";
import styles from "./websites.module.css";

const THE_ROY = {
  name: "The Roy",
  sector: "Fine Dine Restaurant",
  status: "Live",
  image: "the-roy-desktop.webp",
  slug: "the-roy",
  href: "https://theroyrestaurants.com/",
};

function SiteRow({ site, className }) {
  const { name, sector, service, status, image, bar, complete, slug } = site;
  const content = (
    <>
      <span data-move="fade" className={styles.rowName}>
        <h3>{name}</h3>
        <span>{sector}</span>
      </span>
      {service ? <span className={styles.rowService}>{service}</span> : null}
      <StatusChip dot="dot-grey.svg" className={styles.rowStatus}>{status}</StatusChip>
      <span data-move="wipe" className={styles.thumb} style={{ "--wait": "0.15s" }}>
        {complete ? (
          <img src={art(image)} alt="" loading="lazy" className={styles.thumbImage} />
        ) : (
          <BrowserFrame src={image} bar={bar} className={styles.thumbFrame} />
        )}
      </span>
      <img src={art("row-arrow.svg")} alt="" className={styles.rowArrow} />
    </>
  );

  return (
    <li data-scene className={className}>
      <Link to={`/case-studies/${slug}`} className={styles.row}>
        {content}
      </Link>
    </li>
  );
}

export function Websites() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <CategoryHeading title="Websites & Digital Experiences">
        We build digital experiences that communicate brand identity,
        establish credibility, and turn visitors into enquiries.
      </CategoryHeading>

      <article className={styles.motherTerasa}>
        <div data-scene className={cx(styles.group, shared.hoverCard)}>
          <CardLink slug="mother-terasa" label="Mother Terasa Group of Institutions case study" />
          <Tiles count={4} className={styles.tiles} />
          <div data-move="fade" className={styles.groupCopy}>
            <StatusChip dot="dot-green.svg" className={styles.completed}>Completed</StatusChip>
            <p className={styles.sector}>Education</p>
            <h3>Mother Terasa Group of Institutions</h3>
            <p className={styles.text}>
              One parent website that leads students to every college in the
              group.
            </p>
            <p className={cx(styles.sector, styles.services)}>Website Design, SEO</p>
            <Action href="https://www.motherterasakalvi.com/" narrowIcon="arrow-right">
              Visit Live Website
            </Action>
          </div>
          <div className={styles.groupVisual}>
            <BrowserFrame
              src="mother-terasa-desktop.webp"
              alt="Mother Terasa Group website on a laptop"
              className={cx(styles.groupDesktop, shared.lift)}
              data-move="stand"
              style={{ "--wait": "0.1s" }}
            />
            <PhoneFrame
              src="mother-terasa-mobile.webp"
              alt="Mother Terasa Group website on a phone"
              className={cx(styles.groupMobile, shared.lift)}
              data-move="rise"
              style={{ "--wait": "0.45s" }}
            />
          </div>
        </div>

        <div className={styles.colleges}>
          <p>
            <Copy
              wide="15 college and school websites. Tap a box to explore the full site."
              narrow="15 college and school websites"
            />
          </p>
          <ul>
            {COLLEGES.map(({ name, short, image, href }, index) => (
              <li key={name} data-scene>
                <a
                  data-move="postcard"
                  style={{ "--i": index % 5, "--side": index % 2 ? 1 : -1 }}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.college}
                >
                  <img src={art(`colleges/${image}.webp`)} alt="" loading="lazy" className={styles.collegeShot} />
                  <span>
                    {short ? <Copy wide={name} narrow={short} /> : name}
                    <img src={art("arrow-up-right-blue.svg")} alt="" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <article data-scene className={cx(styles.roy, shared.hoverCard)}>
        <CardLink slug="the-roy" label="The Roy case study" />
        <div data-move="fade" className={styles.royCopy} style={{ "--wait": "0.5s" }}>
          <h3>The Roy</h3>
          <p>
            Fine Dine Restaurant, Trichy
            <br />
            Website Design and Development
          </p>
          <StatusChip dot="dot-grey.svg" className={styles.rowStatus}>Live</StatusChip>
          <Action href={THE_ROY.href} className={styles.royAction}>Visit Live Website</Action>
        </div>
        <BrowserFrame
          src="the-roy-desktop.webp"
          alt="The Roy restaurant website on a laptop"
          className={cx(styles.royDesktop, shared.lift)}
          data-move="curtain"
        />
        <PhoneFrame
          src="the-roy-mobile.webp"
          alt="The Roy restaurant website on a phone"
          className={cx(styles.royMobile, shared.lift)}
          data-move="rise"
          style={{ "--wait": "0.7s" }}
        />
      </article>

      <ul className={styles.rows}>
        {/* The Roy is a card of its own on wider screens, a plain row here. */}
        <SiteRow site={THE_ROY} className={styles.narrowRow} />
        {SITES.map((site) => (
          <SiteRow key={site.name} site={site} />
        ))}
      </ul>
    </section>
  );
}
