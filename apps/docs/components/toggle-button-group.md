# Toggle Button Group

A set of toggle buttons where one or more options can be selected. Built on Reka UI's `ToggleGroup`.

## Import

```ts
import { ToggleButtonGroup } from 'vba-heroui-vue'
```

Compound parts:

- `ToggleButtonGroup` — the root container
- `ToggleButtonGroup.Item` — a selectable toggle button
- `ToggleButtonGroup.Separator` — a visual divider between items

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ToggleButtonGroup } from 'vba-heroui-vue'

const align = ref('left')
</script>

<template>
  <ToggleButtonGroup v-model="align" type="single">
    <ToggleButtonGroup.Item value="left">Left</ToggleButtonGroup.Item>
    <ToggleButtonGroup.Item value="center">Center</ToggleButtonGroup.Item>
    <ToggleButtonGroup.Item value="right">Right</ToggleButtonGroup.Item>
  </ToggleButtonGroup>
</template>
```

## Multiple Selection

Set `type="multiple"` to allow several items to be active at once. The model becomes a `string[]`.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { ToggleButtonGroup } from 'vba-heroui-vue'

const styles = ref<string[]>(['bold'])
</script>

<template>
  <ToggleButtonGroup v-model="styles" type="multiple">
    <ToggleButtonGroup.Item value="bold">Bold</ToggleButtonGroup.Item>
    <ToggleButtonGroup.Item value="italic">Italic</ToggleButtonGroup.Item>
    <ToggleButtonGroup.Item value="underline">Underline</ToggleButtonGroup.Item>
  </ToggleButtonGroup>
</template>
```

## Orientation

```vue
<template>
  <ToggleButtonGroup orientation="vertical">
    <ToggleButtonGroup.Item value="a">A</ToggleButtonGroup.Item>
    <ToggleButtonGroup.Item value="b">B</ToggleButtonGroup.Item>
  </ToggleButtonGroup>
</template>
```

## Detached & Full Width

`isDetached` visually separates the buttons instead of connecting them, and `fullWidth` stretches the group to fill its container.

```vue
<template>
  <ToggleButtonGroup is-detached full-width>
    <ToggleButtonGroup.Item value="day">Day</ToggleButtonGroup.Item>
    <ToggleButtonGroup.Separator />
    <ToggleButtonGroup.Item value="week">Week</ToggleButtonGroup.Item>
  </ToggleButtonGroup>
</template>
```

## Props

### ToggleButtonGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'single' \| 'multiple'` | `'single'` | Selection mode |
| `modelValue` | `string \| string[]` | — | Selected value(s) (use with `v-model`) |
| `defaultValue` | `string \| string[]` | — | Uncontrolled initial value(s) |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction |
| `fullWidth` | `boolean` | — | Stretch group to fill its container |
| `isDetached` | `boolean` | `false` | Visually separate (detach) the buttons |
| `isDisabled` | `boolean` | — | Disable the entire group |
| `class` | `string` | — | Additional CSS classes |

### ToggleButtonGroup.Item

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Required value identifying the item |
| `disabled` | `boolean` | — | Disable this item |
| `class` | `string` | — | Additional CSS classes |

### ToggleButtonGroup.Separator

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string \| string[]` | Fired when the selection changes |

## Customization

```css
.toggle-button-group {
  --accent: oklch(0.65 0.22 150);
  --radius: 0.75rem;
}
```
