import { useEffect } from "react";

const BASE_TITLE = "CipherMuteX";

/**
 * Sets the document title and meta description for a route. The app is a
 * client-rendered SPA, so this runs after mount rather than on the server.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE_TITLE}` : `${BASE_TITLE} — Your Gateway to Digital Realm`;

    if (!description) return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute("name", "description");
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", description);
  }, [title, description]);
}
