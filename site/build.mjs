import { createHash } from "node:crypto"
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { marked } from "marked"
import icons from "./icons.mjs"

const toc = []
marked.use({
  renderer: {
    heading({ tokens, depth, text }) {
      const id = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "")
      const html = this.parser.parseInline(tokens)
      if (depth === 2) toc.push(`<a href="#${id}">${html}</a>`)
      return `<h${depth} id="${id}">${html}</h${depth}>\n`
    },
  },
})

const body = marked.parse(readFileSync("README.md", "utf8"))
const intro = body.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? ""
const values = {
  body,
  toc: toc.join(""),
  description: intro.replace(/<[^>]+>/g, "").split(/(?<=\.) /)[1] ?? "",
  year: new Date().getFullYear(),
}
const html = readFileSync("site/template.html", "utf8")
  .replace(/\{\{icon:(\w+)\}\}/g, (_, name) => icons[name])
  .replace(/\{\{(\w+)\}\}/g, (_, key) => values[key])
  .replace(/"\/(style\.css|main\.js)"/g, (_, file) => {
    const hash = createHash("sha256").update(readFileSync(`site/${file}`)).digest("hex").slice(0, 8)
    return `"/${file}?v=${hash}"`
  })

rmSync("_site", { recursive: true, force: true })
mkdirSync("_site")
for (const file of ["style.css", "main.js", "profile.jpg", "favicon.png", "og-image.png"])
  cpSync(`site/${file}`, `_site/${file}`)
writeFileSync("_site/index.html", html)
