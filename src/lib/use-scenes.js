import { useEffect } from "react";

const SHARES = Array.from({ length: 21 }, (_, index) => index / 20);

/**
 * Plays the home page's animations (home/portfolio/motion.css). Each `data-scene`
 * inside `ref` gets `data-on` once half of it, or enough to fill nearly half the
 * window, is on screen. It is taken off again when the scene has fully left, so
 * the animation starts over on the next visit.
 */
export function useScenes(ref) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, intersectionRatio, intersectionRect } of entries) {
          if (!isIntersecting) delete target.dataset.on;
          else if (intersectionRatio >= 0.5 || intersectionRect.height >= window.innerHeight * 0.45) {
            target.dataset.on = "";
          }
        }
      },
      { threshold: SHARES },
    );
    for (const scene of ref.current.querySelectorAll("[data-scene]")) observer.observe(scene);
    return () => observer.disconnect();
  }, [ref]);
}
