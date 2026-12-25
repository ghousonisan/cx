import { art, COLLEGES } from "@/lib/portfolio-content";
import { cx } from "@/lib/cx";
import { Band, cs, Desktop, kit, NextStep, Page, Phone, TopBar } from "./kit";
import styles from "./mother-terasa.module.css";

const FIRST = [
  { title: "Admissions Open", text: "The first button on the page" },
  { title: "Our Institutions", text: "Every college, one menu away" },
  { title: "Campus Life", text: "What the days look like" },
  { title: "Placements", text: "What comes after" },
  { title: "Virtual Tour", text: "A visit before the visit" },
];

const GROUPS = [
  { title: "Engineering and technology", colleges: ["Engineering", "Polytechnic"] },
  { title: "Health sciences", colleges: ["Allied Health", "Nursing", "Pharmacy", "Physiotherapy", "Paramedical", "Yoga and Naturopathy"] },
  { title: "Arts, law and learning", colleges: ["Arts and Science", "Law", "Education", "Physical Education", "School"] },
  { title: "Land and hospitality", colleges: ["Agriculture", "Hotel Management"] },
].map((group) => ({
  ...group,
  colleges: group.colleges.map((name) => COLLEGES.find((college) => college.name === name)),
}));

const BONES = [
  { title: "Same layout", text: "A student who has used one college site already knows the next.", colour: "#101a8e" },
  { title: "Own colour and crest", text: "Every college keeps its own logo and its own shade.", colour: "#e0a83a" },
  { title: "Built for search", text: "Website design and SEO, so each college can be found by its own name.", colour: "#2b9bd7" },
];

export default function MotherTerasaStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.hero}>
        <TopBar href="https://www.motherterasakalvi.com/" visit="Visit motherterasakalvi.com" theme={styles} />
        <h1 data-play="mask">
          One group.
          <br />
          Fifteen colleges.
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>
          One front door for the group, and a website of its own for every
          college behind it.
        </p>
        <Desktop src="mother-terasa-desktop.webp" alt="Mother Terasa Group website on a laptop" eager data-play="rise" style={{ "--wait": "0.2s" }} className={styles.heroDesktop} />
        <Phone src="mother-terasa-mobile.webp" alt="Mother Terasa Group website on a phone" eager data-play="rise" style={{ "--wait": "0.4s" }} className={styles.heroMobile} />
      </Band>

      <Band className={styles.first}>
        <header data-play="from-left">
          <h2>
            What a student
            <br />
            finds first.
          </h2>
          <p>
            The group site sorts every visitor in the first screen, then sends
            them to the right college.
          </p>
        </header>
        <ul data-each="wipe" style={{ "--gap": "0.18s" }}>
          {FIRST.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band className={styles.family}>
        <header data-play="from-left">
          <h2>
            One family.
            <br />
            Fifteen identities.
          </h2>
          <p>Each box opens the real college website.</p>
        </header>
        {GROUPS.map(({ title, colleges }) => (
          <div key={title} className={cx(styles.group, colleges.length > 2 && styles.six)}>
            <div data-play="fade" className={styles.groupHead}>
              <h3>{title}</h3>
              <p>{colleges.length} websites</p>
            </div>
            <ul data-each="door" style={{ "--gap": "0.14s" }}>
              {colleges.map(({ name, short, image, href }) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className={styles.college}>
                    <img src={art(`colleges/${image}.webp`)} alt="" loading="lazy" className={styles.shot} />
                    <span>
                      {short ? (
                        <b>
                          <i className={kit.wide}>{name}</i>
                          <i className={kit.narrow}>{short}</i>
                        </b>
                      ) : (
                        <b>{name}</b>
                      )}
                      <img src={cs("icons/mt-arrow-up-right.svg")} alt="" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Band>

      <Band className={styles.bones}>
        <h2 data-play="mask">
          Shared bones,
          <br />
          own colours.
        </h2>
        <ul data-each="unroll" style={{ "--gap": "0.2s" }}>
          {BONES.map(({ title, text, colour }) => (
            <li key={title} style={{ "--c": colour }}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <NextStep title="Many branches? Give them one family of websites." action="Discuss your website" play="mask" theme={styles} />
    </Page>
  );
}
