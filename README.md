# znamo.app

The website of [Znamo](https://github.com/znamo-app/znamo), built with [Astro](https://astro.build)
as static pages, one per language, and served by nginx (`Dockerfile`, `nginx.conf`), deployed with Coolify.
The Manrope font is in `public/fonts/` (SIL Open Font License, `public/fonts/OFL.txt`). No outside requests.
The dice and printer icons are from [Lucide](https://lucide.dev) (ISC licence), the same ones the app uses.

```sh
npm install
npm run dev          # http://localhost:4321
npm run build        # dist/
npm run check:copy   # no mixed Cyrillic/Latin in a word, no Cyrillic in Latin-script languages
npm run check:size   # every page fits the first TCP round trip (< 14 KB gzipped)
```

## Languages

`/en/`, `/sr/` (Serbian Latin), `/sr-cyrl/`, `/hr/`, `/bs/`; the list is `src/i18n/locales.ts`, the words
`src/i18n/copy/`. English (`en.ts`) defines the shape, so a missing string doesn't build.

- Serbian is written once, in Cyrillic (`sr-cyrl.ts`); the Latin page is made from it. Words that stay
  Latin in Cyrillic text (Znamo, GitHub, QR) are written in Latin there and pass through.
- `/` picks a language: the one chosen from the menu before, else the browser's, else English.
- A `draft` language (Croatian, Bosnian for now) is built and in the menu, but has `noindex`, no hreflang,
  and isn't picked automatically. Make it live once a native speaker has read it and the app speaks it.
- To add a language: a copy file next to the others, an entry in `locales.ts` and in `src/i18n/index.ts`.

## Search engines and link previews

- `public/robots.txt` points to `/sitemap.xml` (`src/pages/sitemap.xml.ts`), which lists the live
  languages with their hreflang alternates; drafts stay out.
- Every page has Open Graph tags with `public/og.png` (1200×630, the same picture for every
  language), and language pages describe the app as structured data (`SoftwareApplication`).
- After a deploy: add `znamo.app` to Google Search Console (a TXT record at the domain), submit the
  sitemap, and import it into Bing Webmaster Tools.
