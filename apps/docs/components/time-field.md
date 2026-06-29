# Time Field

A segmented time entry field built on `@internationalized/date` time values.

## Import

```ts
import { TimeField } from 'vba-heroui-vue'
```

`TimeField` is a compound component: `TimeField.Root` (the field) and
`TimeField.Input` (one editable segment).

::: tip Installing time values
Time values are `@internationalized/date` objects. Install it to construct values:

```bash
npm install @internationalized/date
```
:::

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { TimeField } from 'vba-heroui-vue'
import { parseTime, type TimeValue } from '@internationalized/date'

const value = ref<TimeValue>(parseTime('09:30'))
</script>

<template>
  <TimeField v-model="value">
    <template #default="{ segments }">
      <TimeField.Input
        v-for="segment in segments"
        :key="segment.part"
        :part="segment.part"
      >
        {{ segment.value }}
      </TimeField.Input>
    </template>
  </TimeField>
</template>
```

## Hour cycle & granularity

```vue
<template>
  <!-- 24-hour clock, down to seconds -->
  <TimeField v-model="value" :hour-cycle="24" granularity="second" />

  <!-- 12-hour clock, minutes -->
  <TimeField v-model="value" :hour-cycle="12" granularity="minute" />
</template>
```

## Props

Forwarded to the underlying `TimeField.Root`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `TimeValue` | — | Controlled value (`v-model`) |
| `defaultValue` | `TimeValue` | — | Uncontrolled initial value |
| `placeholder` | `TimeValue` | — | Placeholder time controlling displayed segments |
| `minValue` | `TimeValue` | — | Earliest allowed time |
| `maxValue` | `TimeValue` | — | Latest allowed time |
| `locale` | `string` | — | Locale used for formatting |
| `hourCycle` | `12 \| 24` | — | Hour display cycle |
| `granularity` | `'hour' \| 'minute' \| 'second'` | — | Smallest editable unit |
| `disabled` | `boolean` | `false` | Disable the field |
| `readonly` | `boolean` | `false` | Make the field read-only |
| `required` | `boolean` | `false` | Mark as required |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `invalid` | `boolean` | `false` | Apply invalid styling |
| `name` | `string` | — | Form field name |
| `id` | `string` | — | Element id |

### TimeField.Input

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `part` | `string` | — | Segment part identifier from the `segments` slot data |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `TimeValue \| undefined` | Fired when the value changes |
| `update:placeholder` | `TimeValue` | Fired when the placeholder navigates |

## Customization

Pass a `class` to `TimeField` or `TimeField.Input`, or override the
`time-field` / `date-input-group__segment` styles in your theme.
