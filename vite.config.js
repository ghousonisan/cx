import { fileURLToPath, URL } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

import { chatConfig } from "./server/build-chat-config.js";
import { devChat } from "./server/dev-chat.js";

/* Hover effects only apply from 768px up; the mobile view (<768px) has none.
   Any selector containing :hover is moved into a min-width media query, so
   no CSS file needs touching. Non-hover selectors in the same rule stay put. */
const desktopOnlyHover = () => ({
  postcssPlugin: "desktop-only-hover",
  Rule(rule, { AtRule }) {
    if (!rule.selectors.some((s) => s.includes(":hover"))) return;
    for (let p = rule.parent; p; p = p.parent) {
      if (p.type === "atrule" && /keyframes$/i.test(p.name)) return;
      if (p.type === "atrule" && p.params === "(min-width: 768px)" && p.__hover) return;
    }
    const hover = rule.selectors.filter((s) => s.includes(":hover"));
    const rest = rule.selectors.filter((s) => !s.includes(":hover"));
    const media = new AtRule({ name: "media", params: "(min-width: 768px)" });
    media.__hover = true;
    media.append(rule.clone({ selectors: hover }));
    rule.after(media);
    if (rest.length) rule.selectors = rest;
    else rule.remove();
  },
});
desktopOnlyHover.postcss = true;

export default defineConfig({
  plugins: [react(), devChat(), chatConfig()],
  css: { postcss: { plugins: [desktopOnlyHover()] } },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
