// Every built page must fit the first TCP round trip: 10 packets of ~1,460
// bytes is ~14,600 bytes, and the response headers take ~400 of them. So each
// page's HTML, gzipped as nginx sends it, has to stay under 14,000 bytes.
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { gzipSync } from "node:zlib"

const budget = 14_000
const dist = new URL("../dist/", import.meta.url).pathname
const pages = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (name.endsWith(".html")) pages.push(path)
  }
}
walk(dist)

let over = false
for (const page of pages.sort()) {
  const raw = readFileSync(page)
  const gzipped = gzipSync(raw, { level: 6 }).length
  const flag = gzipped > budget ? "  OVER BUDGET" : ""
  if (flag) over = true
  console.log(`${page.slice(dist.length).padEnd(24)} ${String(raw.length).padStart(7)} B raw  ${String(gzipped).padStart(6)} B gzip${flag}`)
}
if (over) process.exit(1)
