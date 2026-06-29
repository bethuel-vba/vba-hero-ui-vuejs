/*
 * Rename the public package specifier `heroui-vue` -> `vba-heroui-vue` across
 * apps (playground + docs): import specifiers, Vite aliases, tsconfig paths,
 * package.json deps, and docs markdown. Does NOT touch `@heroui-vue/core`,
 * `@heroui-vue/styles`, or `heroui-vue-monorepo`.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const roots = [
  fileURLToPath(new URL('../apps/playground', import.meta.url)),
  fileURLToPath(new URL('../apps/docs', import.meta.url)),
]
const exts = ['.ts', '.vue', '.md', '.json', '.mts', '.js']
// Match standalone `heroui-vue` (not @heroui-vue/..., not heroui-vue-monorepo, not vba-heroui-vue).
const re = /(?<![@\w/-])heroui-vue(?![\w/-])/g

function walk(dir) {
  const out = []
  for (const e of readdirSync(dir)) {
    if (e === 'node_modules' || e === 'dist' || e === '.vitepress') {
      if (e === '.vitepress') { out.push(...walk(join(dir, e))) } // keep config
      continue
    }
    const p = join(dir, e)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (exts.some((x) => e.endsWith(x))) out.push(p)
  }
  return out
}

let files = 0
for (const root of roots) {
  for (const f of walk(root)) {
    const src = readFileSync(f, 'utf8')
    if (!re.test(src)) continue
    writeFileSync(f, src.replace(re, 'vba-heroui-vue'))
    files++
  }
}
console.log(`Renamed specifier in ${files} files.`)
