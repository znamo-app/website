// The sitemap for search engines: every live language page, each with links to
// its other languages (hreflang) and `/` as x-default. Draft languages stay out
// until they're live (see ../i18n/locales.ts).
import type { APIRoute } from "astro"
import { liveLocales } from "../i18n/locales"

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://znamo.app")
  const url = (path: string) => new URL(path, base).href
  const alternates = [
    ...liveLocales.map(
      (locale) => `    <xhtml:link rel="alternate" hreflang="${locale.tag}" href="${url(`/${locale.slug}/`)}"/>`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url("/")}"/>`,
  ].join("\n")
  const entries = liveLocales
    .map((locale) => `  <url>\n    <loc>${url(`/${locale.slug}/`)}</loc>\n${alternates}\n  </url>`)
    .join("\n")
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } })
}
