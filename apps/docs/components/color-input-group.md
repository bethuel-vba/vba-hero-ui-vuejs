# Color Input Group

A styled input container with optional prefix and suffix adornments, used as the visual shell for color text inputs. Built as a compound component.

## Import

```ts
import { ColorInputGroup } from 'vba-heroui-vue'
```

## Usage

```vue
<template>
  <ColorInputGroup>
    <ColorInputGroup.Prefix>#</ColorInputGroup.Prefix>
    <ColorInputGroup.Input placeholder="ffffff" />
    <ColorInputGroup.Suffix>HEX</ColorInputGroup.Suffix>
  </ColorInputGroup>
</template>
```

## Variants

```vue
<template>
  <ColorInputGroup variant="primary" full-width>
    <ColorInputGroup.Input />
  </ColorInputGroup>
  <ColorInputGroup variant="secondary">
    <ColorInputGroup.Input />
  </ColorInputGroup>
</template>
```

## Props (`ColorInputGroup` / `ColorInputGroup.Root`)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `class` | `string` | – | Additional CSS classes |

## Compound Components

| Component | Description |
|-----------|-------------|
| `ColorInputGroup.Input` | The native `<input>` element |
| `ColorInputGroup.Prefix` | Leading adornment slot |
| `ColorInputGroup.Suffix` | Trailing adornment slot |

Each part accepts a `class` prop. `ColorInputGroup.Input` forwards all native input attributes (`placeholder`, `value`, `disabled`, etc.) via attribute fallthrough.

## Customization

The root is a `role="group"` container with `data-slot="color-input-group"`. Styling (variant, full width) is computed on the root and shared with child parts through context. Target the `data-slot` attributes (`color-input-group`, `color-input-group-input`, `color-input-group-prefix`, `color-input-group-suffix`) for custom styling.
