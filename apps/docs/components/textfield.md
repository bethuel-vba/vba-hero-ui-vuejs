# TextField

A composable text input field with a label, description, and input parts.

## Import

```ts
import { TextField } from 'vba-heroui-vue'
```

`TextField` is a compound component. Use its parts via dot notation: `TextField.Label`, `TextField.Input`, `TextField.Description`.

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { TextField } from 'vba-heroui-vue'

const email = ref('')
</script>

<template>
  <TextField full-width>
    <TextField.Label for="email" required>Email</TextField.Label>
    <TextField.Input id="email" v-model="email" type="email" placeholder="you@example.com" />
    <TextField.Description>We'll never share your email.</TextField.Description>
  </TextField>
</template>
```

## Invalid State

Set `invalid` on the root and on the input to surface error styling.

```vue
<template>
  <TextField invalid>
    <TextField.Label for="user">Username</TextField.Label>
    <TextField.Input id="user" invalid v-model="name" />
  </TextField>
</template>
```

## Props

### TextField (Root)

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `fullWidth` | `boolean` | `false` | Expand the field to full width |
| `invalid` | `boolean` | `false` | Mark the field as invalid |
| `disabled` | `boolean` | `false` | Mark the field as disabled |
| `class` | `string` | – | Additional classes |

### TextField.Input

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string \| number` | – | Bound value (`v-model`) |
| `type` | `string` | `'text'` | Native input type |
| `placeholder` | `string` | – | Placeholder text |
| `disabled` | `boolean` | `false` | Disable the input |
| `readonly` | `boolean` | `false` | Make the input read-only |
| `invalid` | `boolean` | `false` | Mark the input as invalid |
| `name` | `string` | – | Form field name |
| `id` | `string` | – | Input id |

### TextField.Label

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `for` | `string` | – | Associated input id |
| `required` | `boolean` | `false` | Show required indicator |

### TextField.Description

Renders a `<p>` with descriptive text. No props beyond default slot.

## Events

### TextField.Input

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired on input; powers `v-model` |
