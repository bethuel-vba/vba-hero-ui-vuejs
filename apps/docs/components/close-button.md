# Close Button

A small icon button for dismissing dialogs, popovers, and toasts. Renders a built-in close (X) icon with an accessible `aria-label`.

## Import

```ts
import { CloseButton } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <CloseButton @click="onClose" />
</template>

<script setup lang="ts">
function onClose() {
  // dismiss the surface
}
</script>
```

## Custom Icon

The default slot replaces the built-in X icon.

```vue
<template>
  <CloseButton aria-label="Dismiss">
    <svg viewBox="0 0 24 24"><!-- custom icon --></svg>
  </CloseButton>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type |
| `disabled` | `boolean` | `false` | Disable interactions |
| `class` | `string` | – | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `click` | `MouseEvent` | Fired on click (native button event) |

## Customization

The button renders with the `close-button` class and a `data-slot="close-button"` attribute, and the icon carries `data-slot="close-button-icon"`. Pass extra classes via the `class` prop or target the `data-slot` attributes to style it.
