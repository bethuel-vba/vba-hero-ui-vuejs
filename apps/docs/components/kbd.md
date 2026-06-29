# Kbd

Renders a keyboard key or shortcut using a semantic `<kbd>` element.

## Import

```ts
import { Kbd } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <Kbd>Esc</Kbd>
</template>
```

## Key Combinations

Compose multiple `Kbd` elements to display a shortcut.

```vue
<template>
  <span>
    <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
  </span>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | — | Additional CSS classes |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Key label |

## Customization

`Kbd` forwards any extra attributes to the underlying `<kbd>` element and applies the `kbd` base class for styling.
