# Select

A dropdown select built on Reka UI primitives.

## Import

```ts
import { Select } from 'vba-heroui-vue'
```

## Usage

Pass an `options` array, or provide custom items via the default slot.

```vue
<script setup>
import { ref } from 'vue'
import { Select } from 'vba-heroui-vue'

const fruit = ref('')
const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', disabled: true },
]
</script>

<template>
  <Select v-model="fruit" :options="options" placeholder="Pick a fruit" />
</template>
```

## Sizes

```vue
<template>
  <Select size="sm" :options="options" />
  <Select size="md" :options="options" />
  <Select size="lg" :options="options" />
</template>
```

## Variants

```vue
<template>
  <Select variant="primary" :options="options" />
  <Select variant="secondary" :options="options" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | — | Selected value (`v-model`) |
| `defaultValue` | `string` | — | Uncontrolled initial value |
| `options` | `{ value: string; label: string; disabled?: boolean }[]` | `[]` | Options rendered when no slot is given |
| `placeholder` | `string` | `'Select an option'` | Placeholder for the trigger |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Trigger size |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `disabled` | `boolean` | `false` | Disable the select |
| `class` | `string` | — | Additional classes on the trigger |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired when selection changes (enables `v-model`) |

## Customization

Style via the BEM classes `.select__trigger`, `.select__value`, `.select__icon`, `.select__popover`, and `.select__option`.
