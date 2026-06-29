# Getting Started

HeroUI Vue is a Vue 3 component library built with Tailwind CSS v4. It's a port of [HeroUI](https://heroui.com/) for the Vue ecosystem.

## Installation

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

## Setup

### 1. Import Styles

Add the styles to your main entry file:

```ts
// main.ts
import { createApp } from 'vue'
import App from './App.vue'
import 'heroui-vue/styles'

createApp(App).mount('#app')
```

### 2. Use a Component

```vue
<script setup lang="ts">
import { Button, Card } from 'vba-heroui-vue'
</script>

<template>
  <Card>
    <Card.Header>
      <Card.Title>Hello World</Card.Title>
    </Card.Header>
    <Card.Content>
      <Button variant="primary">Click me</Button>
    </Card.Content>
  </Card>
</template>
```

## Vite Configuration

If you're using Vite with Tailwind CSS v4, add this to your CSS:

```css
/* src/style.css */
@import "tailwindcss";
@import "heroui-vue/styles";
```

And in your `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
})
```

## Nuxt

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['heroui-vue/styles'],
})
```

## Next Steps

- [Theming](/guide/theming) — customize colors, radius, and spacing
- [Dark Mode](/guide/dark-mode) — add dark mode to your app
- [Components](/components/button) — explore all 87 components
