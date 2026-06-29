# Button Group

Groups related buttons together into a single connected unit.

## Import

```ts
import { ButtonGroup } from 'vba-heroui-vue'
```

Compound parts:

- `ButtonGroup` — the root container
- `ButtonGroup.Separator` — a divider between buttons

## Usage

```vue
<script setup lang="ts">
import { ButtonGroup, Button } from 'vba-heroui-vue'
</script>

<template>
  <ButtonGroup>
    <Button>Cut</Button>
    <Button>Copy</Button>
    <Button>Paste</Button>
  </ButtonGroup>
</template>
```

## Orientation

```vue
<template>
  <ButtonGroup orientation="vertical">
    <Button>Top</Button>
    <Button>Middle</Button>
    <Button>Bottom</Button>
  </ButtonGroup>
</template>
```

## With Separator

```vue
<template>
  <ButtonGroup>
    <Button>Save</Button>
    <ButtonGroup.Separator />
    <Button is-icon-only aria-label="More options">⋯</Button>
  </ButtonGroup>
</template>
```

## Disabled

`isDisabled` marks the whole group via `aria-disabled`. Disable individual buttons with each button's own `disabled` prop.

```vue
<template>
  <ButtonGroup is-disabled>
    <Button>One</Button>
    <Button>Two</Button>
  </ButtonGroup>
</template>
```

## Props

### ButtonGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction |
| `isDisabled` | `boolean` | — | Mark the group as disabled (`aria-disabled`) |
| `class` | `string` | — | Additional CSS classes |

### ButtonGroup.Separator

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | — | Additional CSS classes |

## Customization

```css
.button-group {
  --radius: 0.75rem;
}
```
