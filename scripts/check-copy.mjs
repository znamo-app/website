// Checks the copy files for slips a reader can't see:
// - a word mixing Cyrillic and Latin letters (Cyrillic "а" and Latin "a" look
//   the same, but the Latin page would keep the wrong one and search breaks);
// - Cyrillic in the Latin-script languages (hr, bs, en).
import { readFileSync } from "node:fs"

const dir = new URL("../src/i18n/copy/", import.meta.url)
const cyrillic = /\p{Script=Cyrillic}/u
const latin = /\p{Script=Latin}/u
const problems = []

for (const file of ["sr-cyrl.ts", "hr.ts", "bs.ts", "en.ts"]) {
  const lines = readFileSync(new URL(file, dir), "utf8").split("\n")
  lines.forEach((line, index) => {
    for (const word of line.match(/[\p{L}\p{M}]+/gu) ?? []) {
      const where = `${file}:${index + 1}`
      if (cyrillic.test(word) && latin.test(word)) problems.push(`${where}: "${word}" mixes Cyrillic and Latin`)
      else if (file !== "sr-cyrl.ts" && cyrillic.test(word)) problems.push(`${where}: "${word}" is Cyrillic`)
    }
  })
}

if (problems.length) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log("Copy: no mixed scripts.")
