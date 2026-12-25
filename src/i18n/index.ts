import { bs } from "./copy/bs"
import { type Copy, en } from "./copy/en"
import { hr } from "./copy/hr"
import { srCyrl } from "./copy/sr-cyrl"
import type { LocaleSlug } from "./locales"
import { toLatin } from "./serbian-script"

export type { Copy }

// One copy per language; Serbian Latin is made from the Cyrillic.
export const copy: Record<LocaleSlug, Copy> = {
  en,
  sr: toLatin(srCyrl),
  "sr-cyrl": srCyrl,
  hr,
  bs,
}
