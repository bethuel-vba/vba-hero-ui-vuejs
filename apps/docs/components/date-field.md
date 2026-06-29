# Date Field

A segmented date entry field built on `@internationalized/date` values.

## Import

```ts
import { DateField } from 'vba-heroui-vue'
```

The exported `DateField` is a compound component: `DateField.Root` (the field) and `DateField.Input` (one editable segment).

::: tip Installing date values
Date values are `@internationalized/date` objects. Install it to construct values:

```bash
npm install @internationalized/date
```
:::

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DateField } from 'vba-heroui-vue'
import { parseDate, type DateValue } from '@internationalized/date'

const value = ref<DateValue>(parseDate('2024-01-01'))
</script>

<template>
  <DateField v-model="value">
    <template #default="{ segments }">
      <DateField.Input
        v-for="segment in segments"
        :key="segment.part"
        :part="segment.part"
      >
        {{ segment.value }}
      </DateField.Input>
    </template>
  </DateField>
</template>
```

The default slot exposes `segments` (an array of `{ part, value }`) from the
underlying field. Render one `DateField.Input` per segment.

## Granularity

Control how precise the field is with `granularity`:

```vue
<template>
  <!-- Date only -->
  <DateField v-model="value" granularity="day" />

  <!-- Date + time down to the minute -->
  <DateField v-model="value" granularity="minute" :hour-cycle="24" />
</template>
```

## Props

These props are forwarded to the underlying `DateField.Root`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `DateValue` | — | Controlled value (`v-model`) |
| `defaultValue` | `DateValue` | — | Uncontrolled initial value |
| `placeholder` | `DateValue` | — | Placeholder date that controls the displayed segments |
| `minValue` | `DateValue` | — | Earliest allowed date |
| `maxValue` | `DateValue` | — | Latest allowed date |
| `locale` | `string` | — | Locale used for formatting segments |
| `hourCycle` | `12 \| 24` | — | Hour display cycle |
| `granularity` | `'day' \| 'hour' \| 'minute' \| 'second'` | — | Smallest editable unit |
| `hideTimeZone` | `boolean` | — | Hide the time-zone segment |
| `disabled` | `boolean` | `false` | Disable the field |
| `readonly` | `boolean` | `false` | Make the field read-only |
| `required` | `boolean` | `false` | Mark as required |
| `isDateUnavailable` | `(date: DateValue) => boolean` | — | Mark specific dates unavailable |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `invalid` | `boolean` | `false` | Apply invalid styling |
| `name` | `string` | — | Form field name |
| `id` | `string` | — | Element id |

### DateField.Input

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `part` | `string` | — | Segment part identifier from the `segments` slot data |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `DateValue \| undefined` | Fired when the value changes |
| `update:placeholder` | `DateValue` | Fired when the placeholder navigates |

## Customization

Pass a `class` to `DateField` or `DateField.Input`, or override the
`date-field` / `date-input-group__segment` styles in your theme.
