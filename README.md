# CX — CipherMuteX website

The CipherMuteX marketing site, built from the
[CX Website design](https://www.figma.com/design/CRkou1LibsGreGrsctKqO6/CX---Website-design)
Figma file.

## Stack

- **React 19** with plain JSX (no TypeScript)
- **Vite 7** for dev server and build
- **React Router 7** for routing
- **CSS Modules** for styling — design tokens are CSS custom properties in
  `src/styles/globals.css`
- Fonts loaded from Google Fonts in `index.html`: Outfit (primary), Oxanium,
  Manrope, DM Sans, Poppins, Anton, Playfair Display SC

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build
npm run lint
```

## Project layout

```
index.html                 app shell, font links, base meta tags
vite.config.js             Vite config, "@" → src alias
src/
  main.jsx                 createRoot + <BrowserRouter>
  app.jsx                  route table, shared layout, scroll restoration
  pages/                   one component per route, each with its CSS module
    home.jsx
    about.jsx about.module.css
    contact.jsx contact.module.css
    services.jsx service-detail.jsx services.module.css
    case-study.jsx                     /case-studies/<slug>, picks the study
    case-studies.jsx case-study-detail.jsx case-studies.module.css
                                       older versions, not routed
    careers.jsx job-detail.jsx careers.module.css
    legal.jsx not-found.jsx
  components/
    header.jsx footer.jsx brand.jsx    site shell
    ui.jsx                             Container, buttons, SectionHeading
    home/                              the home page's sections
    case-study/                        one component + CSS module per study
    faq.jsx marquee.jsx cta-panel.jsx legal-page.jsx
    contact-form.jsx application-form.jsx form.module.css
  lib/
    assets.js              generated map of every Figma asset → /figma/…
    cx.js                  class-name join helper
    use-page-meta.js       sets document.title and the meta description
    site.js                navigation, contact details, service list
    services-content.js case-studies-content.js
    careers-content.js legal-content.js
  styles/
    globals.css            design tokens, resets, base element styles
    shared.module.css      patterns modules pull in with `composes`
public/figma/              assets exported from the Figma file
```

### Design tokens

Colours, the type scale, fonts, gradients and shadows are defined once as
custom properties on `:root` in `src/styles/globals.css`, and consumed from
CSS modules:

```css
/* Hero.module.css */
.title {
  color: var(--color-navy);
  font-size: var(--text-h3);
}
```

Prefer these over literal hex values so the site stays in step with the Figma
variables.

Patterns that repeat across pages — the page container, the rounded hero
panel, section rhythm, the gradient headline accent, stat numbers, card
surfaces — live in `src/styles/shared.module.css` and are pulled in with
`composes`:

```css
.hero {
  composes: pageHero from "../styles/shared.module.css";
}
```

### Assets

Everything under `public/figma/` was exported from the Figma file and is
referenced through the generated `asset` map in `src/lib/assets.js`, which
keeps one key per file:

```jsx
import { asset } from "@/lib/assets";

<img src={asset.arrowRight02} alt="" />;
```

### Content

Page copy lives in `src/lib/*-content.js` rather than inline in components, so
the marketing text can be edited without touching layout code.

## Notes on the implementation

- **The forms have no backend.** The contact enquiry and job application forms
  validate and show their submitted state locally. The design does not specify
  an endpoint, so none is wired up — point them at an API or form service when
  one exists.
- **The chatbox needs a key.** `public/chat.php` holds the assistant's
  instructions and calls the Claude API. Put
  `CHAT_API_KEY=...` in `.env.local`: `npm run dev` reads it, and
  `npm run build` writes it to `dist/chat-config.php` for the web host. A
  `chat-config.php` one folder above `public_html` (copy
  `server/chat-config.example.php`) wins over that one. Never put the key in
  `src/` or `public/`, and never commit or share `dist`.
- **Deploying needs an SPA fallback.** This is a client-rendered single-page
  app, so the host must serve `index.html` for any unmatched path, otherwise
  deep links like `/services/seo-and-sem` will 404 on refresh.
  `public/.htaccess` does this on Hostinger. On Netlify add
  `/* /index.html 200` to a `_redirects` file; on Vercel add a catch-all
  rewrite; on nginx use `try_files $uri /index.html`.
- **SEO is weaker than server rendering.** Titles and meta descriptions are set
  per route by `usePageMeta` after mount. If search visibility matters, a
  prerender step or a move back to a framework with SSG is worth considering.
- The home page's service cards use `position: sticky` to reproduce the stacked
  scroll behaviour from the prototype.
- Layouts are responsive down to mobile. The Figma file also contains dedicated
  mobile frames (412 px); the breakpoints here were derived from the desktop
  frames and have not been diffed against those mobile designs.
