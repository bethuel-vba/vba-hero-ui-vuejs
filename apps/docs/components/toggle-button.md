# Toggle Button

A two-state button that can be toggled on or off. Built on Reka UI's `Toggle`.

## Import

```ts
import { ToggleButton } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ToggleButton } from 'vba-heroui-vue'

const bold = ref(false)
</script>

<template>
  <ToggleButton v-model:pressed="bold">Bold</ToggleButton>
</template>
```

## Uncontrolled

Use `defaultValue` for an uncontrolled initial state.

```vue
<template>
  <ToggleButton :default-value="true">Italic</ToggleButton>
</template>
```

## Disabled

```vue
<template>
  <ToggleButton disabled>Underline</ToggleButton>
</template>
```

## With Icon

```vue
<template>
  <ToggleButton aria-label="Toggle bold">
    <svg viewBox="0 0 24 24" class="size-4">...</svg>
  </ToggleButton>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pressed` | `boolean` | — | Controlled pressed state (use with `v-model:pressed`) |
| `defaultValue` | `boolean` | — | Uncontrolled initial pressed state |
| `disabled` | `boolean` | `false` | Disable interactions |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:pressed` | `boolean` | Fired when the pressed state changes |

## Customization

Override CSS variables to customize the toggle button:

```css
.toggle-button {
  --accent: oklch(0.65 0.22 150);
}
```
