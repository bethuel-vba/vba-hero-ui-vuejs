# Label

An accessible label for form controls, built on Reka UI's label primitive.

## Import

```ts
import { Label } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Label, InputGroup } from 'vba-heroui-vue'

const value = ref('')
</script>

<template>
  <Label for="name" is-required>Full name</Label>
  <InputGroup>
    <InputGroup.Input id="name" v-model="value" />
  </InputGroup>
</template>
```

Use the `for` prop to associate the label with a control by its `id`. Clicking the label then focuses that control.

## States

```vue
<template>
  <Label is-required>Required field</Label>
  <Label is-disabled>Disabled field</Label>
  <Label is-invalid>Invalid field</Label>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `for` | `string` | – | id of the associated control |
| `isRequired` | `boolean` | `false` | Show the required indicator |
| `isDisabled` | `boolean` | `false` | Style as disabled |
| `isInvalid` | `boolean` | `false` | Style as invalid |
| `class` | `string` | – | Additional classes |
