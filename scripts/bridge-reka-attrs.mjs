/*
 * Bridge react-aria data-attributes (used by the upstream HeroUI CSS) to the
 * reka-ui equivalents, so animations and stateful styles fire in the Vue port.
 *
 * Strategy: wrap each react-aria attribute token in `:is(<rac>, <reka>)` so the
 * rule matches under BOTH frameworks, in any selector context (combined,
 * descendant, with `&`). Run once on freshly-copied upstream CSS.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dir = fileURLToPath(new URL('../packages/styles/src/components/', import.meta.url))

// [reactAriaToken, rekaToken]
const universal = [
  ['[data-entering="true"]', '[data-state="open"]'],
  ['[data-exiting="true"]', '[data-state="closed"]'],
  ['[data-open="true"]', '[data-state="open"]'],
  ['[data-expanded="true"]', '[data-state="open"]'],
  // Overlay placement: react-aria data-placement → reka-ui data-side (popover/tooltip/menu)
  ['[data-placement="top"]', '[data-side="top"]'],
  ['[data-placement="bottom"]', '[data-side="bottom"]'],
  ['[data-placement="left"]', '[data-side="left"]'],
  ['[data-placement="right"]', '[data-side="right"]'],
]

const perFile = {
  'tabs.css': [['[data-selected="true"]', '[data-state="active"]']],
  'switch.css': [['[data-selected="true"]', '[data-state="checked"]']],
  'checkbox.css': [['[data-selected="true"]', '[data-state="checked"]']],
  'checkbox-group.css': [['[data-selected="true"]', '[data-state="checked"]']],
  'radio.css': [['[data-selected="true"]', '[data-state="checked"]']],
  'radio-group.css': [['[data-selected="true"]', '[data-state="checked"]']],
  'toggle-button.css': [
    ['[data-selected="true"]', '[data-state="on"]'],
    ['[data-pressed="true"]', '[data-state="on"]'],
  ],
  'toggle-button-group.css': [
    ['[data-selected="true"]', '[data-state="on"]'],
    ['[data-pressed="true"]', '[data-state="on"]'],
  ],
  'menu.css': [['[data-hovered="true"]', '[data-highlighted]'], ['[data-selected="true"]', '[aria-selected="true"]']],
  'menu-item.css': [['[data-hovered="true"]', '[data-highlighted]'], ['[data-selected="true"]', '[aria-selected="true"]']],
  'list-box.css': [['[data-hovered="true"]', '[data-highlighted]'], ['[data-selected="true"]', '[aria-selected="true"]']],
  'list-box-item.css': [['[data-hovered="true"]', '[data-highlighted]'], ['[data-selected="true"]', '[aria-selected="true"]']],
  'dropdown.css': [['[data-hovered="true"]', '[data-highlighted]']],
  'select.css': [['[data-hovered="true"]', '[data-highlighted]'], ['[data-selected="true"]', '[data-state="checked"]']],
  'combo-box.css': [['[data-hovered="true"]', '[data-highlighted]'], ['[data-selected="true"]', '[aria-selected="true"]']],
  'autocomplete.css': [['[data-hovered="true"]', '[data-highlighted]'], ['[data-selected="true"]', '[aria-selected="true"]']],
  'pagination.css': [['[data-hovered="true"]', '[data-highlighted]']],
  'calendar.css': [['[data-selected="true"]', '[data-selected]']],
  'range-calendar.css': [['[data-selected="true"]', '[data-selected]']],
}

let total = 0
const touched = []
for (const file of readdirSync(dir).filter((f) => f.endsWith('.css') && f !== 'index.css')) {
  let css = readFileSync(dir + file, 'utf8')
  const before = css
  for (const [rac, reka] of [...universal, ...(perFile[file] ?? [])]) {
    if (css.includes(rac)) css = css.split(rac).join(`:is(${rac}, ${reka})`)
  }
  if (css !== before) {
    writeFileSync(dir + file, css)
    total++
    touched.push(file)
  }
}
console.log(`Bridged ${total} files: ${touched.join(', ')}`)
