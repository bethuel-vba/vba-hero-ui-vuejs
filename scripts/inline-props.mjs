/*
 * Convert `interface Props { ... }` + `defineProps<Props>()` to an inline
 * `defineProps<{ ... }>()`. The named local `Props` interface isn't nameable in
 * emitted .d.ts, which breaks declaration emit for compound (Object.assign)
 * exports (TS4023). Inlining the prop type fixes it while keeping full types.
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../packages/vue/src/components/', import.meta.url))

function walk(dir) {
  const out = []
  for (const e of readdirSync(dir)) {
    const p = join(dir, e)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (e.endsWith('.vue')) out.push(p)
  }
  return out
}

function extractBlock(src, startIdx) {
  // startIdx points at the '{' of `interface Props {`
  let depth = 0
  for (let i = startIdx; i < src.length; i++) {
    if (src[i] === '{') depth++
    else if (src[i] === '}') {
      depth--
      if (depth === 0) return i // index of closing }
    }
  }
  return -1
}

let changed = 0
const skipped = []
for (const file of walk(root)) {
  let src = readFileSync(file, 'utf8')
  if (!src.includes('defineProps<Props>()')) continue
  const m = src.match(/\binterface\s+Props\s*\{/)
  if (!m) { skipped.push([file, 'no interface Props']); continue }
  const braceStart = m.index + m[0].length - 1
  const closeIdx = extractBlock(src, braceStart)
  if (closeIdx === -1) { skipped.push([file, 'unbalanced']); continue }
  const body = src.slice(braceStart + 1, closeIdx).trim()

  // Remove the whole `interface Props {...}` declaration (and a trailing blank line).
  const declStart = m.index
  let declEnd = closeIdx + 1
  if (src.slice(declEnd, declEnd + 1) === '\n') declEnd++
  if (src.slice(declEnd, declEnd + 1) === '\n') declEnd++
  src = src.slice(0, declStart) + src.slice(declEnd)

  // Inline into defineProps. Indent body for readability.
  const indented = body.split('\n').map((l) => '  ' + l).join('\n')
  src = src.replace('defineProps<Props>()', `defineProps<{\n${indented}\n}>()`)

  writeFileSync(file, src)
  changed++
}

console.log(`Converted ${changed} files.`)
if (skipped.length) console.log('Skipped:', JSON.stringify(skipped, null, 2))
