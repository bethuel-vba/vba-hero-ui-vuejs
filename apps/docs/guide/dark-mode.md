# Dark Mode

HeroUI Vue ships with full dark mode support via the `useTheme` composable.

## Basic Usage

```vue
<script setup lang="ts">
import { useTheme } from 'vba-heroui-vue'

const { theme, setTheme, isDark } = useTheme()
</script>

<template>
  <button @click="setTheme(isDark() ? 'light' : 'dark')">
    Toggle Dark Mode
  </button>
</template>
```

## Theme Options

| Value | Behavior |
|-------|----------|
| `'light'` | Force light mode |
| `'dark'` | Force dark mode |
| `'system'` | Follow OS preference (default) |

## Persistence

The selected theme is automatically saved to `localStorage` under the key `heroui-vue-theme` and restored on page load.

## Manual Control

You can also toggle dark mode without the composable by adding/removing the `dark` class:

```ts
document.documentElement.classList.add('dark')
document.documentElement.setAttribute('data-theme', 'dark')
```

## CSS Classes

The dark theme applies `class="dark"` and `data-theme="dark"` to `document.documentElement`. All dark theme CSS variables are scoped to `.dark, [data-theme="dark"]`.
