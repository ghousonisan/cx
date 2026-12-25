import { useState } from "react";

import { cx } from "@/lib/cx";
import { Count } from "./count";
import { Band, cs, NextStep, Page, TopBar } from "./kit";
import styles from "./ak57-ads.module.css";

/** One entry per report from Meta Ads Manager. `best` is the Leads campaign with the most
    chats, `image` the report itself: file, its size, and its width on a phone. */
const MONTHS = [
  { name: "Feb", full: "February 2026", chats: 94, spend: 1437, clicks: 711, reach: 66176, best: ["Group shirt", 94, "15.29"], image: ["feb", 1172, 160, 1113] },
  { name: "Apr + May", short: "Apr-May", full: "April and May 2026", chats: 544, spend: 12692, clicks: 5916, reach: 313997, best: ["New Leads", 230, "21.18"], image: ["apr-may", 1412, 562, 1130] },
  { name: "Jun", full: "June 2026", chats: 430, spend: 19821, clicks: 6670, reach: 777319, best: ["10/6 Leads", 276, "40.67"], image: ["jun", 1412, 628, 1130] },
  { name: "Jul", full: "July 2026", chats: 1186, spend: 33309, clicks: 12101, reach: 2397040, best: ["Track pants", 456, "2.21"], image: ["jul", 776, 650, 714] },
  { name: "Aug", full: "August 2026", chats: 902, spend: 37719, clicks: 9377, reach: 1580574, best: ["Group shirt", 900, "34.51"], image: ["aug", 1163, 606, 1105] },
  { name: "Sep", full: "September 2026", chats: 716, spend: 25129, clicks: 14999, reach: 778175, best: ["ak new Leads", 473, "25.45"], image: ["sep", 1172, 348, 1113] },
  { name: "Oct", full: "October 2026", chats: 390, spend: 25099, clicks: 12345, reach: 644568, best: ["Group shirt new", 187, "33.99"], image: ["oct", 1172, 476, 1113] },
  { name: "Nov", full: "November 2026", chats: 1330, spend: 30073, clicks: 17880, reach: 1067482, best: ["New Leads", 1065, "13.14"], image: ["nov", 1172, 476, 1113] },
];

const CHARTS = [
  { title: "People reached", unit: "in lakhs", of: ({ reach }) => reach / 100000, digits: 1 },
  { title: "Ad spend", unit: "in thousand rupees", of: ({ spend }) => spend / 1000, digits: 1 },
  { title: "Clicks", unit: "total each month", of: ({ clicks }) => clicks, digits: 0 },
];

const SPEND = [
  { name: "Leads", rupees: 14666, chats: "1,324 chats" },
  { name: "Awareness", rupees: 9716, chats: "3 chats" },
  { name: "Traffic", rupees: 5692, chats: "3 chats" },
];

const CHEAPEST = "Jul";
const BEST_CHATS = Math.max(...MONTHS.map(({ best }) => best[1]));

function Rupee() {
  return <span className={styles.rupee}>₹</span>;
}

/** Bars that rise one after the other, each carrying its number up with it. */
function Bars({ of, digits = 0, short = false, gap = 0.1, className }) {
  const most = Math.max(...MONTHS.map(of));

  return (
    <ol data-each="bars" style={{ "--gap": `${gap}s` }} className={cx(styles.bars, className)}>
      {MONTHS.map((month, index) => (
        <li key={month.name} style={{ "--share": of(month) / most }}>
          <span>{(short && month.short) || month.name}</span>
          <i aria-hidden="true" />
          <b>
            <Count value={of(month)} digits={digits} wait={index * gap} />
          </b>
        </li>
      ))}
    </ol>
  );
}

function MonthPicker() {
  const [picked, setPicked] = useState(MONTHS.length - 1);
  const { full, chats, spend, clicks, reach, image } = MONTHS[picked];
  const [file, width, height, narrow] = image;
  const facts = [
    ["Chats started", chats],
    ["Ad spend", spend, true],
    ["Clicks", clicks],
    ["People reached", reach],
  ];

  return (
    <>
      <div data-each="pop" style={{ "--gap": "0.06s" }} role="group" aria-label="Month" className={styles.tabs}>
        {MONTHS.map(({ name }, index) => (
          <button key={name} type="button" aria-pressed={index === picked} onClick={() => setPicked(index)}>
            {name}
          </button>
        ))}
      </div>
      <dl data-play="fade" aria-live="polite" className={styles.facts}>
        {facts.map(([label, value, money]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {money ? <Rupee /> : null}
              <Count key={picked} value={value} />
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.reports}>
        <div
          data-play="unroll"
          role="region"
          aria-label={`Report from Meta Ads Manager, ${full}`}
          tabIndex={0}
          className={styles.report}
          style={{ "--wide": narrow, "--full": file === "jul" ? 776 : 1248 }}
        >
          <img key={file} src={cs(`ak57-ads-${file}.webp`)} width={width} height={height} alt={`Meta Ads Manager table of the campaigns in ${full}`} />
        </div>
      </div>
    </>
  );
}

export default function Ak57AdsStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.cover}>
        <TopBar theme={styles} />
        <h1 data-each="slam" style={{ "--gap": "0.2s" }}>
          <span>94 chats in February.</span>
          <span>1,330 in November.</span>
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>
          What Meta ads did for AK57 Mens World in 2026. A chat is a message
          conversation started from an ad.
        </p>
        <Bars of={({ chats }) => chats} gap={0.14} className={styles.chats} />
        <small data-play="fade" style={{ "--wait": "0.4s" }}>
          April and May come as one report. There is no March report.
        </small>
      </Band>

      <Band className={styles.totals}>
        <p data-play="stamp">
          <strong><Count value={5592} /></strong> chats started
        </p>
        <p data-play="stamp" style={{ "--wait": "0.2s" }}>
          <strong><Count value={79999} wait={0.2} /></strong> clicks
        </p>
        <p data-play="stamp" style={{ "--wait": "0.4s" }}>
          <strong><Rupee /><Count value={185280} wait={0.4} /></strong> ad spend
        </p>
      </Band>

      <Band className={styles.months}>
        <h2 data-play="slam">Reach, spend, clicks</h2>
        <div className={styles.charts}>
          {CHARTS.map(({ title, unit, of, digits }) => (
            <section key={title}>
              <h3>{title}</h3>
              <p>{unit}</p>
              <Bars of={of} digits={digits} short className={styles.small} />
            </section>
          ))}
        </div>
      </Band>

      <Band className={styles.best}>
        <h2 data-play="slam">Best campaign each month</h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          The Leads campaign with the most chats, and what each chat cost.
        </p>
        <span className={styles.head}>Cost per chat</span>
        <ol data-each="bars" style={{ "--gap": "0.12s" }} className={styles.campaigns}>
          {MONTHS.map(({ name, best: [campaign, chats, cost] }) => (
            <li key={name} className={cx(name === CHEAPEST && styles.cheapest)} style={{ "--share": chats / BEST_CHATS }}>
              <span className={styles.who}>
                <span>{name}</span> <em>{campaign}</em>
              </span>
              <i aria-hidden="true" />
              <b>
                {chats.toLocaleString("en-IN")}
                <span className={styles.extra}> chats</span>
              </b>
              <strong><Rupee />{cost}</strong>
            </li>
          ))}
        </ol>
      </Band>

      <Band className={styles.november}>
        <h2 data-play="slam">Where November’s money went</h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          Leads ads ask people to message. Awareness and traffic ads help people
          find the shop, so they bring few chats.
        </p>
        <ul data-each="wipe" style={{ "--gap": "0.45s" }} className={styles.spend}>
          {SPEND.map(({ name, rupees, chats }, index) => (
            <li key={name} style={{ "--part": rupees }}>
              <h3>{name}</h3>
              <strong><Rupee /><Count value={rupees} wait={index * 0.45} /></strong>
              <span>{chats}</span>
            </li>
          ))}
        </ul>
      </Band>

      <Band className={styles.pick}>
        <h2 data-play="slam">Pick a month</h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          The real reports from Meta Ads Manager.
          <span className={styles.swipe}> Swipe a table to see all columns.</span>
        </p>
        <MonthPicker />
      </Band>

      <Band className={styles.orders}>
        <div>
          <h2 data-play="slam">Group shirt orders</h2>
          <p data-play="fade" style={{ "--wait": "0.3s" }}>
            Sales figures given by AK57, not counted by Meta.
          </p>
        </div>
        <p data-play="stamp" style={{ "--wait": "0.2s" }}>
          <strong><Count value={18190} wait={0.2} /></strong> pieces sold
        </p>
        <p data-play="stamp" style={{ "--wait": "0.4s" }}>
          <strong><Rupee /><Count value={6730300} wait={0.4} /></strong> sales value
        </p>
      </Band>

      <NextStep title="See the store we built" action="Open the AK57 page" to="/case-studies/ak57" play="slam" theme={styles} />
    </Page>
  );
}
