import { useEffect } from "react";

let locks = 0;
let saved = null;

function lock() {
  if (locks++ > 0) return;
  const body = document.body;
  const root = document.documentElement;
  const gap = window.innerWidth - document.documentElement.clientWidth;
  saved = { overflow: root.style.overflow, paddingRight: body.style.paddingRight };
  // Keep the page from jumping sideways when the scrollbar disappears.
  if (gap > 0) {
    body.style.paddingRight = `${
      (parseFloat(getComputedStyle(body).paddingRight) || 0) + gap
    }px`;
  }
  // On <html>, not <body>: html has its own overflow-x, so a body overflow
  // would stop propagating to the viewport and break the sticky header.
  root.style.overflow = "hidden";
}

function unlock() {
  if (--locks > 0) return;
  locks = 0;
  if (!saved) return;
  document.documentElement.style.overflow = saved.overflow;
  document.body.style.paddingRight = saved.paddingRight;
  saved = null;
}

/** Stops the page behind an open dropdown / menu / overlay from scrolling.
 *  Reference-counted, so stacked overlays release the lock only when all
 *  are closed. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    lock();
    return unlock;
  }, [active]);
}
