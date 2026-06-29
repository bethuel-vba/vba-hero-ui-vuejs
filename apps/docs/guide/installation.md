# Installation

A complete, framework-by-framework guide to adding HeroUI Vue to a project. For a quick overview, see [Getting Started](/guide/getting-started).

## Requirements

- **Vue** 3.4 or later
- **Tailwind CSS** v4 (`tailwindcss@^4`)
- A bundler that supports Tailwind v4 — Vite (`@tailwindcss/vite`) or PostCSS (`@tailwindcss/postcss`)

## 1. Install the package

::: code-group

```sh [pnpm]
pnpm add vba-heroui-vue
```

```sh [yarn]
yarn add vba-heroui-vue
```

```sh [npm]
npm install vba-heroui-vue
```

:::

Tailwind CSS v4 is a peer dependency — install it if your project doesn't have it yet:

::: code-group

```sh [pnpm]
pnpm add -D tailwindcss @tailwindcss/vite
```

```sh [npm]
npm install -D tailwindcss @tailwindcss/vite
```

:::

## 2. Import the stylesheet

HeroUI Vue ships a single framework-agnostic stylesheet that contains the design tokens, base styles, and every component's CSS. Import it **once** — either from JavaScript or from your main CSS file.

**Option A — from your CSS entry (recommended with Tailwind v4):**

```css
/* src/style.css */
@import "tailwindcss";
@import "heroui-vue/styles";
```

**Option B — from your JS entry:**

```ts
// main.ts
import 'heroui-vue/styles'
```

> The stylesheet already includes `@import "tailwindcss"` internally, so Option A's explicit Tailwind import is only needed if you also use Tailwind utility classes elsewhere in the same file.

## 3. Framework setup

### Vite

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

```ts
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import './style.css' // contains @import "heroui-vue/styles"

createApp(App).mount('#app')
```

### Nuxt 3

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['heroui-vue/styles'],
  vite: {
    plugins: [
      // @ts-expect-error - tailwind vite plugin
      (await import('@tailwindcss/vite')).default(),
    ],
  },
})
```

Components are tree-shakeable named imports, so you can use them directly in any `.vue` file without global registration:

```vue
<script setup lang="ts">
import { Button } from 'vba-heroui-vue'
</script>
```

### PostCSS (Webpack, etc.)

If you're not on Vite, use the PostCSS plugin:

```sh
npm install -D @tailwindcss/postcss
```

```js
// postcss.config.mjs
export default {
  plugins: { '@tailwindcss/postcss': {} },
}
```

## 4. Use a component

```vue
<script setup lang="ts">
import { Button, Card } from 'vba-heroui-vue'
</script>

<template>
  <Card>
    <Card.Header>
      <Card.Title>It works!</Card.Title>
    </Card.Header>
    <Card.Content>
      <Button variant="primary">Get started</Button>
    </Card.Content>
  </Card>
</template>
```

## Optional dependencies

Some components rely on additional peer packages only when you use them:

| Components | Package | Why |
|------------|---------|-----|
| Calendar, Date Field, Date Picker, Date Range Picker, Time Field | `@internationalized/date` | To construct/parse date values (e.g. `parseDate('2024-01-01')`) |

Install when needed:

```sh
npm install @internationalized/date
```

## Next steps

- [Theming](/guide/theming) — design tokens overview
- [Customization](/guide/customization) — deep-dive on overriding styles
- [Dark Mode](/guide/dark-mode) — wire up light/dark/system
