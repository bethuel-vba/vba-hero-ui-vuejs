#!/usr/bin/env node
/**
 * HeroUI Vue — Component Generator
 *
 * Usage:
 *   node scripts/add-component.mjs ComponentName
 *
 * Example:
 *   node scripts/add-component.mjs ColorPicker
 *
 * This creates:
 *   packages/vue/src/components/color-picker/ColorPicker.vue
 *   packages/vue/src/components/color-picker/color-picker.styles.ts
 *   packages/vue/src/components/color-picker/index.ts
 *
 * Then add the export to packages/vue/src/index.ts manually:
 *   export * from './components/color-picker'
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const name = process.argv[2]
if (!name) {
  console.error('Usage: node scripts/add-component.mjs ComponentName')
  process.exit(1)
}

// Convert PascalCase to kebab-case
const kebab = name.replace(/([A-Z])/g, (m, l, i) => (i > 0 ? '-' : '') + l.toLowerCase())
const block = kebab // BEM block name

const dir = join(__dirname, '..', 'packages', 'vue', 'src', 'components', kebab)

if (existsSync(dir)) {
  console.error(`Component "${name}" already exists at ${dir}`)
  process.exit(1)
}

mkdirSync(dir, { recursive: true })

// styles file
writeFileSync(
  join(dir, `${kebab}.styles.ts`),
  `import { tv, type VariantProps } from '@heroui-vue/core'

export const ${toCamel(kebab)}Variants = tv({
  base: '${block}',
  variants: {
    // Add variants here matching your CSS classes
    // variant: { primary: '${block}--primary' },
  },
  defaultVariants: {},
})

export type ${name}Variants = VariantProps<typeof ${toCamel(kebab)}Variants>
`,
)

// Vue SFC
writeFileSync(
  join(dir, `${name}.vue`),
  `<script setup lang="ts">
import { computed } from 'vue'
import { ${toCamel(kebab)}Variants, type ${name}Variants } from './${kebab}.styles'

interface Props extends ${name}Variants {
  class?: string
}

const props = defineProps<Props>()
const classes = computed(() => ${toCamel(kebab)}Variants({ class: props.class }))
</script>

<template>
  <div :class="classes" v-bind="$attrs">
    <slot />
  </div>
</template>
`,
)

// index.ts
writeFileSync(
  join(dir, 'index.ts'),
  `export { default as ${name} } from './${name}.vue'
export { ${toCamel(kebab)}Variants, type ${name}Variants } from './${kebab}.styles'
`,
)

console.log(`✅ Created component "${name}" at packages/vue/src/components/${kebab}/`)
console.log(`\n📌 Don't forget to add the export to packages/vue/src/index.ts:`)
console.log(`   export * from './components/${kebab}'`)
console.log(`\n📌 Add CSS to packages/styles/src/components/${kebab}.css`)
console.log(`   and import it in packages/styles/src/components/index.css`)

function toCamel(kebab) {
  return kebab.replace(/-([a-z])/g, (_, l) => l.toUpperCase())
}
