import { useState } from "react";

import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { Ak57Brand, CroppedLogo, InilaxaBrand } from "./shared";
import shared from "./shared.module.css";
import styles from "./clients.module.css";

function Logos({ copy = false }) {
  return (
    <ul className={cx(styles.logos, copy && styles.copy)} aria-hidden={copy || undefined}>
      <li><CroppedLogo src="logo-mukkani.webp" alt="Mukkani" className={styles.mukkani} /></li>
      <li><CroppedLogo src="logo-nesswa.webp" alt="Nesswa" className={styles.nesswa} /></li>
      <li><Ak57Brand className={styles.ak57} /></li>
      <li><InilaxaBrand className={styles.inilaxa} /></li>
      <li className={styles.name}>Arugamanga</li>
      <li className={styles.motherTerasa}>
        <CroppedLogo src="logo-mother-terasa.webp" alt="" className={styles.motherTerasaLogo} />
        <span>
          <b>MOTHER TERASA</b>
          <span>GROUP OF INSTITUTIONS</span>
          <small>Run by Mother Terasa Educational and Charitable Trust</small>
        </span>
      </li>
      <li className={styles.name}>The Roy</li>
      <li><CroppedLogo src="logo-zaikhaa.webp" alt="Zaikhaa" className={styles.zaikhaa} /></li>
    </ul>
  );
}

export function PortfolioClients() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={styles.clients} aria-labelledby="clients-title">
      <div className={cx(shared.wrap, styles.top)}>
        <h2 id="clients-title">Businesses We’ve Worked With</h2>
        <button
          type="button"
          className={styles.pause}
          aria-pressed={paused}
          aria-label={paused ? "Play the logo strip" : "Pause the logo strip"}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? (
            <span className={styles.playIcon} aria-hidden="true" />
          ) : (
            <img src={art("icon-pause.svg")} alt="" />
          )}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>

      <div className={styles.viewport}>
        <div className={cx(styles.track, paused && styles.paused)}>
          <Logos />
          <Logos copy />
        </div>
      </div>
    </section>
  );
}
