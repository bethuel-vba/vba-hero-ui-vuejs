# Textarea

A multi-line text input.

## Import

```ts
import { Textarea } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup>
import { ref } from 'vue'
import { Textarea } from 'vba-heroui-vue'

const message = ref('')
</script>

<template>
  <Textarea v-model="message" placeholder="Your message" :rows="5" />
</template>
```

## States

```vue
<template>
  <Textarea disabled placeholder="Disabled" />
  <Textarea readonly model-value="Read only" />
  <Textarea invalid placeholder="Invalid" />
</template>
```

## Full Width

```vue
<template>
  <Textarea full-width placeholder="Full width" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | — | Bound value (`v-model`) |
| `placeholder` | `string` | — | Placeholder text |
| `rows` | `number` | `4` | Visible rows |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `disabled` | `boolean` | `false` | Disable interactions |
| `readonly` | `boolean` | `false` | Make read only |
| `invalid` | `boolean` | `false` | Apply invalid styling (`data-invalid`) |
| `id` | `string` | — | Element id |
| `name` | `string` | — | Form field name |
| `class` | `string` | — | Additional classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired on input (enables `v-model`) |

## Customization

Style via the `.textarea` BEM class and the `.textarea--full-width` modifier.
