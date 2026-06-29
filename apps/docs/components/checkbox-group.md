# Checkbox Group

Manages a set of checkboxes as a single value, returning the selected values as an array.

## Import

```ts
import { CheckboxGroup, Checkbox, Label } from 'vba-heroui-vue'
```

## Usage

The group's `v-model` is a `string[]` of the selected checkbox `value`s.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CheckboxGroup, Checkbox, Label } from 'vba-heroui-vue'

const selected = ref<string[]>(['email'])
</script>

<template>
  <CheckboxGroup v-model="selected">
    <Label class="flex items-center gap-2">
      <Checkbox value="email" /> Email
    </Label>
    <Label class="flex items-center gap-2">
      <Checkbox value="sms" /> SMS
    </Label>
    <Label class="flex items-center gap-2">
      <Checkbox value="push" /> Push
    </Label>
  </CheckboxGroup>
</template>
```

## Orientation

```vue
<template>
  <CheckboxGroup v-model="selected" orientation="horizontal">
    <Checkbox value="a" />
    <Checkbox value="b" />
  </CheckboxGroup>
</template>
```

## Disabled

Disabling the group disables all contained checkboxes.

```vue
<template>
  <CheckboxGroup v-model="selected" disabled>
    <Checkbox value="a" />
    <Checkbox value="b" />
  </CheckboxGroup>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string[]` | — | Selected values (use with `v-model`) |
| `defaultValue` | `string[]` | — | Initial selection when uncontrolled |
| `disabled` | `boolean` | `false` | Disable all checkboxes |
| `required` | `boolean` | — | Mark the group as required |
| `name` | `string` | — | Form field name |
| `orientation` | `'horizontal' \| 'vertical'` | — | Layout direction |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string[]` | Fired when the selection changes |
