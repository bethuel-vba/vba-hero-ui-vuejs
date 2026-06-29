# Checkbox

A binary control that can be checked, unchecked, or indeterminate.

## Import

```ts
import { Checkbox } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox } from 'vba-heroui-vue'

const checked = ref(false)
</script>

<template>
  <Checkbox v-model="checked" />
</template>
```

## With a Label

Compose the checkbox with a `Label` for an accessible, clickable caption.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox, Label } from 'vba-heroui-vue'

const accepted = ref(false)
</script>

<template>
  <Label class="flex items-center gap-2">
    <Checkbox v-model="accepted" id="terms" />
    Accept terms and conditions
  </Label>
</template>
```

## Indeterminate

`modelValue` accepts `'indeterminate'` in addition to `true` / `false`.

```vue
<template>
  <Checkbox model-value="indeterminate" />
</template>
```

## Colors

```vue
<template>
  <Checkbox :model-value="true" color="accent" />
  <Checkbox :model-value="true" color="success" />
  <Checkbox :model-value="true" color="warning" />
  <Checkbox :model-value="true" color="danger" />
</template>
```

## Disabled

```vue
<template>
  <Checkbox disabled />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `boolean \| 'indeterminate'` | — | Checked state (use with `v-model`) |
| `defaultChecked` | `boolean` | — | Initial checked state when uncontrolled |
| `disabled` | `boolean` | `false` | Disable interactions |
| `required` | `boolean` | — | Mark as required in a form |
| `id` | `string` | — | Element id |
| `name` | `string` | — | Form field name |
| `value` | `string` | — | Submitted value when checked |
| `color` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | Visual color |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `boolean \| 'indeterminate'` | Fired when the checked state changes |
