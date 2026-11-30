# CX — CipherMuteX website

The CipherMuteX marketing site, built from the
[CX Website design](https://www.figma.com/design/CRkou1LibsGreGrsctKqO6/CX---Website-design)
Figma file.

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — design tokens live in `src/app/globals.css` under `@theme`
- Fonts via `next/font/google`: Outfit (primary), Oxanium, Manrope, DM Sans,
  Poppins, Anton, Playfair Display SC

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

## Project layout

```
src/
  app/                     one directory per route
    page.tsx               home
    about/ contact/ work-flow/ careers/ services/ case-studies/
    privacy-policy/ terms-and-conditions/ cookie-policy/
  components/
    header.tsx footer.tsx  site shell, rendered by app/layout.tsx
    ui.tsx                 Container, buttons, SectionHeading
    home/                  the home page's sections
    faq.tsx marquee.tsx contact-form.tsx application-form.tsx …
  lib/
    assets.ts              generated map of every Figma asset → /public/figma
    site.ts                navigation, contact details, service list
    services-content.ts    per-service page copy
    case-studies-content.ts
    careers-content.ts legal-content.ts
public/figma/              assets exported from the Figma file
```

### Design tokens

Colours, the type scale and font families are defined once in
`src/app/globals.css` and consumed as Tailwind utilities — `text-navy`,
`text-body`, `bg-ice`, `text-h3`, `font-oxanium`, and so on. Prefer these over
raw hex values so the site stays in step with the Figma variables.

### Assets

Everything under `public/figma/` was exported from the Figma file and is
referenced through the generated `asset` map in `src/lib/assets.ts`, which keeps
one key per file:

```tsx
import { asset } from "@/lib/assets";

<Image src={asset.arrowRight02} alt="" width={20} height={20} />;
```

### Content

Page copy is kept in `src/lib/*-content.ts` rather than inline in components, so
the marketing text can be edited without touching layout code.

## Notes on the implementation

- The forms (contact enquiry and job application) validate and show their
  submitted state locally. The design does not specify a backend, so no endpoint
  is wired up yet — point them at an API route or form service when one exists.
- The home page's service cards use `position: sticky` to reproduce the stacked
  scroll behaviour from the prototype.
- Layouts are responsive down to mobile. The Figma file also contains dedicated
  mobile frames (412 px); the breakpoints here were derived from the desktop
  frames and have not been diffed against those mobile designs.
