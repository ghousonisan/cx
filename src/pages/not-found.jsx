import { usePageMeta } from "@/lib/use-page-meta";
import AnimatedContent from "@/components/animated-content";
import { Container, PrimaryButton } from "@/components/ui";
import styles from "./not-found.module.css";

export default function NotFoundPage() {
  usePageMeta("Page not found", "The page you were looking for does not exist.");

  return (
    <Container>
      <AnimatedContent
        trigger="mount"
        distance={36}
        duration={0.75}
        stagger={0.08}
        className={styles.wrap}
      >
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>We couldn’t find that page</h1>
        <p className={styles.body}>
          The link may be out of date, or the page may have moved. Head back to
          the homepage to carry on.
        </p>
        <PrimaryButton to="/" withArrow={false}>
          Back to home
        </PrimaryButton>
      </AnimatedContent>
    </Container>
  );
}
