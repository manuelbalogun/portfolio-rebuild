import fs from 'node:fs'
import path from 'node:path'
const root = path.resolve(process.argv[2] || 'dist')
const walk = dir => fs.readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)])
const files = walk(root)
const pages = files.filter(p => p.endsWith('.html'))
if (!pages.length) throw new Error('No built pages to verify')
let checked = 0
for (const file of pages) {
  const html = fs.readFileSync(file,'utf8')
  for (const tag of html.match(/<(?:img|video|source|script|link|meta)\b[^>]*>/g) || []) {
    if (/https?:[^\s"'<>]*(?:framerusercontent\.com|framer\.app|fonts\.googleapis\.com|fonts\.gstatic\.com)/i.test(tag)) throw new Error('External core resource in '+file)
  }
  for (const match of html.matchAll(/\/(?:media|fonts)\/[^\s,"'<>?#)&]+/g)) {
    if (!fs.existsSync(path.join(root,match[0]))) throw new Error('Missing local asset '+match[0]+' in '+file)
    checked++
  }
}
for (const file of files.filter(p => p.endsWith('.css'))) {
  const css = fs.readFileSync(file,'utf8')
  if (/url\(["']?https?:\/\/[^)]*(?:framerusercontent\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)/i.test(css)) throw new Error('External core CSS resource in '+file)
  for (const match of css.matchAll(/url\(["']?(\/(?:media|fonts)\/[^)"']+)["']?\)/g)) {
    if (!fs.existsSync(path.join(root,match[1]))) throw new Error('Missing CSS asset '+match[1])
    checked++
  }
}
console.log('Verified '+pages.length+' pages and '+checked+' local asset references; no Framer or Google font delivery dependency.')
