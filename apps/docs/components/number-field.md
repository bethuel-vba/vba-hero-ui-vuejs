# Number Field

A numeric input with increment and decrement steppers and locale-aware formatting.

## Import

```ts
import { NumberField } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { NumberField } from 'vba-heroui-vue'

const quantity = ref(1)
</script>

<template>
  <NumberField v-model="quantity" :min="0" :max="10" :step="1" />
</template>
```

## Min, Max and Step

```vue
<template>
  <NumberField v-model="quantity" :min="0" :max="100" :step="5" />
</template>
```

## Formatting

`formatOptions` accepts any `Intl.NumberFormatOptions`, optionally paired with a `locale`.

```vue
<template>
  <NumberField
    v-model="price"
    :format-options="{ style: 'currency', currency: 'EUR' }"
    locale="fr-FR"
  />
</template>
```

## Disabled and Readonly

```vue
<template>
  <NumberField v-model="quantity" disabled />
  <NumberField v-model="quantity" readonly />
</template>
```

## Composition

Compound parts are exposed for custom layouts:

```vue
<template>
  <NumberField.Root v-model="quantity" class="number-field">
    <NumberField.DecrementButton>–</NumberField.DecrementButton>
    <NumberField.Input />
    <NumberField.IncrementButton>+</NumberField.IncrementButton>
  </NumberField.Root>
</template>
```

Available parts: `NumberField.Root`, `NumberField.Input`, `NumberField.IncrementButton`, `NumberField.DecrementButton`. Also exported individually as `NumberFieldRoot`, `NumberFieldInput`, `NumberFieldIncrementButton`, and `NumberFieldDecrementButton`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `number` | — | Current value (use with `v-model`) |
| `defaultValue` | `number` | — | Initial value when uncontrolled |
| `min` | `number` | — | Minimum value |
| `max` | `number` | — | Maximum value |
| `step` | `number` | — | Step increment |
| `disabled` | `boolean` | `false` | Disable interactions |
| `readonly` | `boolean` | `false` | Make the field read-only |
| `required` | `boolean` | — | Mark as required in a form |
| `name` | `string` | — | Form field name |
| `id` | `string` | — | Element id |
| `placeholder` | `string` | — | Input placeholder |
| `formatOptions` | `Intl.NumberFormatOptions` | — | Number formatting options |
| `locale` | `string` | — | Locale used for formatting |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `number` | Fired when the value changes |
