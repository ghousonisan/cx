import { cx } from "@/lib/cx";
import styles from "./vyess-message.module.css";

/** Phone notification of the Vyess FMS booking platform. Set its size with --m. */
export function VyessMessage({ image, title, className, children, ...rest }) {
  return (
    <div className={cx(styles.message, className)} {...rest}>
      <img src={image} alt="" />
      <p>
        <b>{title}</b>
        {children}
      </p>
    </div>
  );
}
