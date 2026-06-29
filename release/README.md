# vba-heroui-vue

Beautiful, accessible, customizable **Vue 3** components — a Vue port of [HeroUI](https://heroui.com/), built on [Reka UI](https://reka-ui.com/) + **Tailwind CSS v4**.

- 🧩 **78 components** — buttons, forms, overlays, date & color pickers, data display, feedback…
- ♿ **Accessible** — powered by Reka UI headless primitives
- 🎨 **Themeable** — OKLCH design tokens via CSS variables (light/dark + custom themes)
- 📦 **Typed** — full TypeScript declarations
- 🌳 **Tree-shakeable** — named imports

## Installation

### From npm

```sh
pnpm add vba-heroui-vue          # or: npm i / yarn add
```

### Directly from GitHub (no npm needed)

```sh
pnpm add github:YOUR_GITHUB_USER/vba-heroui-vue
# npm:  npm i github:YOUR_GITHUB_USER/vba-heroui-vue
```

> Requires **Vue ≥ 3.4** and **Tailwind CSS v4** in your project.
> Date components additionally need `@internationalized/date` (optional).

## Setup

```ts
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import 'vba-heroui-vue/styles' // design tokens + component styles

createApp(App).mount('#app')
```

Make sure Tailwind v4 is enabled (e.g. via `@tailwindcss/vite`):

```css
/* style.css */
@import 'tailwindcss';
@import 'vba-heroui-vue/styles';
```

## Usage

```vue
<script setup lang="ts">
import { Button, Card, Modal } from 'vba-heroui-vue'
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <Card>
    <Card.Header>
      <Card.Title>Hello 👋</Card.Title>
    </Card.Header>
    <Card.Content>
      <Button variant="primary" @click="open = true">Open modal</Button>
    </Card.Content>
  </Card>

  <Modal v-model:open="open">
    <Modal.Header><Modal.Heading>Title</Modal.Heading></Modal.Header>
    <Modal.Body>Content goes here.</Modal.Body>
  </Modal>
</template>
```

## Theming

Override any design token in your CSS:

```css
:root {
  --accent: oklch(0.62 0.19 254);
  --radius: 0.5rem;
}
```

Dark mode: add the `dark` class (or `data-theme="dark"`) to `<html>`, or use the `useTheme()` composable.

## License

[MIT](./LICENSE)
