# Description

Inline helper text that explains a form field. Renders a `<span>`.

## Import

```ts
import { Description } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Label, Description, InputGroup } from 'vba-heroui-vue'

const password = ref('')
</script>

<template>
  <Label for="pwd">Password</Label>
  <InputGroup>
    <InputGroup.Input id="pwd" v-model="password" type="password" />
  </InputGroup>
  <Description>Use at least 8 characters.</Description>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `class` | `string` | – | Additional classes |

The text is provided through the default slot.
