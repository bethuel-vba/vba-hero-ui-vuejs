# Input Group

An input wrapper that pairs a text input or textarea with prefix and suffix adornments.

## Import

```ts
import { InputGroup } from 'vba-heroui-vue'
```

`InputGroup` is a compound component. Use its parts via dot notation: `InputGroup.Input`, `InputGroup.TextArea`, `InputGroup.Prefix`, `InputGroup.Suffix`. Clicking anywhere in the group focuses the inner input.

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { InputGroup } from 'vba-heroui-vue'

const amount = ref('')
</script>

<template>
  <InputGroup full-width>
    <InputGroup.Prefix>$</InputGroup.Prefix>
    <InputGroup.Input v-model="amount" type="number" placeholder="0.00" />
    <InputGroup.Suffix>USD</InputGroup.Suffix>
  </InputGroup>
</template>
```

## Variants

```vue
<template>
  <InputGroup variant="primary">
    <InputGroup.Input v-model="value" placeholder="Primary" />
  </InputGroup>

  <InputGroup variant="secondary">
    <InputGroup.Input v-model="value" placeholder="Secondary" />
  </InputGroup>
</template>
```

## Textarea

```vue
<template>
  <InputGroup full-width>
    <InputGroup.TextArea v-model="message" :rows="4" placeholder="Your message" />
  </InputGroup>
</template>
```

## Props

### InputGroup (Root)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `invalid` | `boolean` | `false` | Mark the group as invalid |
| `disabled` | `boolean` | `false` | Mark the group as disabled |
| `class` | `string` | – | Additional classes |

### InputGroup.Input

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| number` | – | Bound value (`v-model`) |
| `type` | `string` | `'text'` | Native input type |
| `placeholder` | `string` | – | Placeholder text |
| `disabled` | `boolean` | `false` | Disable the input |
| `readonly` | `boolean` | `false` | Make the input read-only |
| `name` | `string` | – | Form field name |
| `id` | `string` | – | Input id |

### InputGroup.TextArea

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | – | Bound value (`v-model`) |
| `placeholder` | `string` | – | Placeholder text |
| `disabled` | `boolean` | `false` | Disable the textarea |
| `readonly` | `boolean` | `false` | Make it read-only |
| `name` | `string` | – | Form field name |
| `id` | `string` | – | Textarea id |
| `rows` | `number` | – | Visible row count |

### InputGroup.Prefix / InputGroup.Suffix

Leading and trailing adornment slots. No props beyond the default slot.

## Events

### InputGroup.Input / InputGroup.TextArea

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired on input; powers `v-model` |
