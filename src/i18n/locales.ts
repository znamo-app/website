// The languages of the site. The order here is the order of the language menu.
//
// `slug` is the URL folder (/sr-cyrl/), `tag` the BCP 47 tag for <html lang> and
// hreflang, `og` the Open Graph locale for link previews. A `draft` language is built and in the menu, so it can be reviewed,
// but it is kept out of search engines (noindex, no hreflang) and out of the
// automatic choice on `/`, until the app itself speaks it: a page in a language
// the app can't show would be a promise we don't keep.

export const locales = [
  { slug: "en", tag: "en", name: "English", og: "en_US", draft: false },
  { slug: "sr", tag: "sr-Latn", name: "Srpski (latinica)", og: "sr_RS", draft: false },
  { slug: "sr-cyrl", tag: "sr-Cyrl", name: "Српски (ћирилица)", og: "sr_RS", draft: false },
  { slug: "hr", tag: "hr", name: "Hrvatski", og: "hr_HR", draft: true },
  { slug: "bs", tag: "bs", name: "Bosanski", og: "bs_BA", draft: true },
] as const

export type Locale = (typeof locales)[number]
export type LocaleSlug = Locale["slug"]

export const defaultLocale: LocaleSlug = "en"

export const liveLocales = locales.filter((locale) => !locale.draft)

export function localeBySlug(slug: string): Locale {
  const locale = locales.find((candidate) => candidate.slug === slug)
  if (!locale) throw new Error(`Unknown locale: ${slug}`)
  return locale
}

// Where the choice is remembered when someone picks a language from the menu.
export const storageKey = "znamo-lang"
