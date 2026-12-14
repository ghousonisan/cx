import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { footerNav, site, socials } from "@/lib/site";
import { BrandLockup } from "./brand";
import styles from "./footer.module.css";

const socialIcon = {
  linkedin: asset.linkedin,
  instagram: asset.instagram,
  facebook: asset.facebook,
};

function FooterLinkList({ heading, links }) {
  return (
    <div className={styles.group}>
      <h3 className={styles.groupHeading}>{heading}</h3>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.href} className={styles.linkRow}>
            <Link to={link.href} className={styles.link}>
              {link.label}
            </Link>
            {link.badge ? (
              <span className={styles.badge}>{link.badge}</span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer
      className={styles.footer}
      style={{ backgroundImage: `url("${asset.footerBg}")` }}
    >
      <div className={styles.inner}>
        <div className={styles.brandRow}>
          <div className={styles.brandSummary}>
            <BrandLockup variant="footer" />
            <p className={styles.blurb}>{site.blurb}</p>
          </div>
          <p className={styles.statement}>{site.footerStatement}</p>
        </div>

        <div className={styles.directory}>
          <div className={styles.group}>
            <div className={styles.group}>
              <h3 className={styles.contactHeading}>Get in Touch with Us</h3>
              <div className={styles.contactLines}>
                <a href={`mailto:${site.email}`} className={styles.email}>
                  {site.email}
                </a>
                <a
                  href={`tel:${site.phone.replace(/\s/g, "")}`}
                  className={styles.phone}
                >
                  {site.phone}
                </a>
              </div>
            </div>

            <div className={styles.group}>
              <h3 className={styles.groupHeading}>Follow us On</h3>
              <ul className={styles.socials}>
                {socials.map((social) => (
                  <li key={social.icon}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={social.label}
                      className={styles.socialButton}
                    >
                      <img src={socialIcon[social.icon]} alt="" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <FooterLinkList heading="Company" links={footerNav.company} />
          {/* TEMPORARILY HIDDEN - remove this comment wrapper to show Case Studies again.
          <FooterLinkList heading="Case Studies" links={footerNav.caseStudies} />
          */}
          <FooterLinkList heading="Services" links={footerNav.services} />
        </div>

        <div className={styles.legal}>
          <ul className={styles.legalLinks}>
            {footerNav.legal.map((link) => (
              <li key={link.href}>
                <Link to={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
          <p>{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
