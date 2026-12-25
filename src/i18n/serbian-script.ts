// Serbian is written once, in Cyrillic, and the Latin page is made from it.
//
// Cyrillic to Latin is exact, letter for letter (љ → lj, џ → dž); the other way
// round is not (is "nj" one letter or two?). And anything already in Latin,
// such as Znamo, GitHub, QR, URLs and HTML tags, passes through untouched, so
// the Cyrillic copy can carry them as they are.

const letters: Record<string, string> = {
  А: "A", Б: "B", В: "V", Г: "G", Д: "D", Ђ: "Đ", Е: "E", Ж: "Ž", З: "Z", И: "I",
  Ј: "J", К: "K", Л: "L", Љ: "Lj", М: "M", Н: "N", Њ: "Nj", О: "O", П: "P", Р: "R",
  С: "S", Т: "T", Ћ: "Ć", У: "U", Ф: "F", Х: "H", Ц: "C", Ч: "Č", Џ: "Dž", Ш: "Š",
  а: "a", б: "b", в: "v", г: "g", д: "d", ђ: "đ", е: "e", ж: "ž", з: "z", и: "i",
  ј: "j", к: "k", л: "l", љ: "lj", м: "m", н: "n", њ: "nj", о: "o", п: "p", р: "r",
  с: "s", т: "t", ћ: "ć", у: "u", ф: "f", х: "h", ц: "c", ч: "č", џ: "dž", ш: "š",
}

const twoLetter: Record<string, string> = { Lj: "LJ", Nj: "NJ", Dž: "DŽ" }

export function cyrillicToLatin(text: string): string {
  const all = Array.from(text)
  return all.map((character, index) => {
    const latin = letters[character]
    if (!latin) return character
    // Љ in a word in capitals is LJ (ЉУБАВ → LJUBAV), otherwise Lj (Љубав → Ljubav).
    const next = all[index + 1] ?? ""
    const shouting = next !== "" && next === next.toUpperCase() && next !== next.toLowerCase()
    return shouting && twoLetter[latin] ? twoLetter[latin] : latin
  }).join("")
}

// Every string in a copy object, converted; keys and structure stay.
export function toLatin<T>(value: T): T {
  if (typeof value === "string") return cyrillicToLatin(value) as T
  if (Array.isArray(value)) return value.map(toLatin) as T
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, toLatin(inner)])) as T
  }
  return value
}
