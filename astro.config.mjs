import { defineConfig } from "astro/config"

// Static output, served by nginx (Dockerfile). Each language is a folder,
// /en/, /sr/, ..., made by src/pages/[lang]/index.astro; `/` picks one.
//
// Budget: each page, headers included, fits the first TCP round trip
// (~14 KB compressed), so the CSS is inlined instead of a second request.
// `npm run check:size` keeps it there.
export default defineConfig({
  site: "https://znamo.app",
  trailingSlash: "always",
  compressHTML: true,
  build: { format: "directory", inlineStylesheets: "always" },
})
