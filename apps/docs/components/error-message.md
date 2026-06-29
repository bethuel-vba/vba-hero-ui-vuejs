# Error Message

Inline error text for a form field. Renders a `<span>`.

## Import

```ts
import { ErrorMessage } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'
import { Label, ErrorMessage, InputGroup } from 'vba-heroui-vue'

const email = ref('')
const error = computed(() => (email.value.includes('@') ? '' : 'Enter a valid email.'))
</script>

<template>
  <Label for="email">Email</Label>
  <InputGroup :invalid="!!error">
    <InputGroup.Input id="email" v-model="email" type="email" />
  </InputGroup>
  <ErrorMessage v-if="error">{{ error }}</ErrorMessage>
</template>
```

Render the message conditionally (for example with `v-if`) so it only appears when the field is invalid.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional classes |

The message is provided through the default slot.
