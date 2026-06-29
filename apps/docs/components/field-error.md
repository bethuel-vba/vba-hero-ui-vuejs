# Field Error

A block-level container for validation feedback attached to a field. Renders a `<div>`.

## Import

```ts
import { FieldError } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Label, FieldError, InputGroup } from 'vba-heroui-vue'

const username = ref('')
const errors = ref<string[]>([])
</script>

<template>
  <Label for="username">Username</Label>
  <InputGroup :invalid="errors.length > 0">
    <InputGroup.Input id="username" v-model="username" />
  </InputGroup>
  <FieldError v-if="errors.length">
    <p v-for="msg in errors" :key="msg">{{ msg }}</p>
  </FieldError>
</template>
```

Unlike `ErrorMessage` (inline `<span>`), `FieldError` is a block container suited to grouping one or more error lines. It carries `data-visible="true"` for styling.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional classes |

Content is provided through the default slot.
