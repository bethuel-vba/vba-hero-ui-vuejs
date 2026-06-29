# Input

A single-line text input with variants and validation states.

## Import

```ts
import { Input } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup>
import { ref } from 'vue'
import { Input } from 'vba-heroui-vue'

const value = ref('')
</script>

<template>
  <Input v-model="value" placeholder="Enter your name" />
</template>
```

## Variants

```vue
<template>
  <Input variant="primary" placeholder="Primary" />
  <Input variant="secondary" placeholder="Secondary" />
</template>
```

## States

```vue
<template>
  <Input disabled placeholder="Disabled" />
  <Input readonly model-value="Read only" />
  <Input invalid placeholder="Invalid" />
</template>
```

## Full Width

```vue
<template>
  <Input full-width placeholder="Full width" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| number` | — | Bound value (`v-model`) |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `type` | `string` | `'text'` | Native input type |
| `placeholder` | `string` | — | Placeholder text |
| `disabled` | `boolean` | `false` | Disable interactions |
| `readonly` | `boolean` | `false` | Make read only |
| `invalid` | `boolean` | `false` | Apply invalid styling (`data-invalid`) |
| `id` | `string` | — | Element id |
| `name` | `string` | — | Form field name |
| `autocomplete` | `string` | — | Native autocomplete hint |
| `class` | `string` | — | Additional classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired on input (enables `v-model`) |
| `change` | `Event` | Native change event |
| `focus` | `FocusEvent` | Fired on focus |
| `blur` | `FocusEvent` | Fired on blur |

## Customization

Style via the `.input` BEM class and its modifiers (`.input--primary`, `.input--secondary`, `.input--full-width`).
