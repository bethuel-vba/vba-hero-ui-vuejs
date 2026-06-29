# Switch

A toggle control for switching a single setting on or off.

## Import

```ts
import { Switch } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Switch } from 'vba-heroui-vue'

const enabled = ref(false)
</script>

<template>
  <Switch v-model="enabled" />
</template>
```

## With a Label

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Switch, Label } from 'vba-heroui-vue'

const notifications = ref(true)
</script>

<template>
  <Label class="flex items-center gap-2">
    <Switch v-model="notifications" id="notifications" />
    Enable notifications
  </Label>
</template>
```

## Sizes

```vue
<template>
  <Switch size="sm" />
  <Switch size="md" />
  <Switch size="lg" />
</template>
```

## Colors

```vue
<template>
  <Switch :model-value="true" color="accent" />
  <Switch :model-value="true" color="success" />
  <Switch :model-value="true" color="warning" />
  <Switch :model-value="true" color="danger" />
</template>
```

## Disabled

```vue
<template>
  <Switch disabled />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `boolean` | — | Checked state (use with `v-model`) |
| `defaultChecked` | `boolean` | — | Initial state when uncontrolled |
| `disabled` | `boolean` | `false` | Disable interactions |
| `required` | `boolean` | — | Mark as required in a form |
| `id` | `string` | — | Element id |
| `name` | `string` | — | Form field name |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Switch size |
| `color` | `'accent' \| 'success' \| 'warning' \| 'danger'` | `'accent'` | Visual color when on |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `boolean` | Fired when the checked state changes |
