# Calendar Year Picker

A year-selection grid built on reka-ui's `YearPickerRoot`. Typically used to swap a calendar's heading for a quick year jump.

## Import

```ts
import { CalendarYearPicker } from 'vba-heroui-vue'
// also exported as `YearPicker`
```

Install `@internationalized/date` if you construct date values yourself.

## Usage

The picker exposes a `Trigger` (whose `open` state you drive yourself) and a year grid via the default slot.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CalendarYearPicker } from 'vba-heroui-vue'
import { type DateValue, parseDate } from '@internationalized/date'

const value = ref<DateValue>(parseDate('2026-06-15'))
const open = ref(false)
</script>

<template>
  <CalendarYearPicker v-model="value" :open="open" v-slot="{ grid }">
    <CalendarYearPicker.Trigger :open="open" @toggle="open = !open">
      <CalendarYearPicker.TriggerHeading>{{ value.year }}</CalendarYearPicker.TriggerHeading>
      <CalendarYearPicker.TriggerIndicator />
    </CalendarYearPicker.Trigger>

    <CalendarYearPicker.Grid v-if="open">
      <CalendarYearPicker.GridBody>
        <CalendarYearPicker.GridRow v-for="(row, i) in grid" :key="i">
          <CalendarYearPicker.Cell
            v-for="cell in row"
            :key="cell.toString()"
            :date="cell"
          >
            <CalendarYearPicker.CellTrigger :year="cell" />
          </CalendarYearPicker.Cell>
        </CalendarYearPicker.GridRow>
      </CalendarYearPicker.GridBody>
    </CalendarYearPicker.Grid>
  </CalendarYearPicker>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `DateValue` | — | Selected year (use `v-model`) |
| `defaultValue` | `DateValue` | — | Uncontrolled initial value |
| `placeholder` | `DateValue` | — | Focused year range when empty |
| `minValue` | `DateValue` | — | Earliest selectable year |
| `maxValue` | `DateValue` | — | Latest selectable year |
| `locale` | `string` | — | BCP-47 locale |
| `disabled` | `boolean` | `false` | Disable the picker |
| `readonly` | `boolean` | `false` | Prevent changes |
| `isYearDisabled` | `(date: DateValue) => boolean` | — | Mark years disabled |
| `isYearUnavailable` | `(date: DateValue) => boolean` | — | Mark years unavailable |
| `open` | `boolean` | `false` | Reflected as `data-open` for styling |
| `class` | `string` | — | Extra classes on the root |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `DateValue \| undefined` | Fired when a year is selected |
| `update:placeholder` | `DateValue` | Fired when the focused range changes |

## Sub-components

| Component | Description |
|-----------|-------------|
| `CalendarYearPicker.Trigger` | Toggle button; `:open` prop + `@toggle` event |
| `CalendarYearPicker.TriggerHeading` | Label text inside the trigger |
| `CalendarYearPicker.TriggerIndicator` | Chevron icon (default provided) |
| `CalendarYearPicker.Grid` | Year grid |
| `CalendarYearPicker.GridBody` / `GridRow` | Grid sections |
| `CalendarYearPicker.Cell` | Year cell wrapper (`:date`) |
| `CalendarYearPicker.CellTrigger` | Selectable year button (`:year`) |
