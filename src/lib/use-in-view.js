import { useEffect, useState } from "react";

/** True once `share` of the element is on screen, false again once it has fully left. */
export function useInView(ref, share = 0.15) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, intersectionRatio } = entries.at(-1);
        if (!isIntersecting) setInView(false);
        else if (intersectionRatio >= share) setInView(true);
      },
      { threshold: [0, share] },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, share]);

  return inView;
}
