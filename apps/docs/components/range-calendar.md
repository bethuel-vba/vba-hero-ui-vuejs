# Range Calendar

A calendar for selecting a start/end date range, built on reka-ui's `RangeCalendarRoot`.

## Import

```ts
import { RangeCalendar } from 'vba-heroui-vue'
```

Install `@internationalized/date` if you construct date values yourself:

```bash
npm install @internationalized/date
```

## Usage

The model value is a `{ start, end }` object of `DateValue`s.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { RangeCalendar } from 'vba-heroui-vue'
import { type DateValue, parseDate } from '@internationalized/date'

const value = ref<{ start: DateValue | undefined; end: DateValue | undefined }>({
  start: parseDate('2026-06-10'),
  end: parseDate('2026-06-17'),
})
</script>

<template>
  <RangeCalendar v-model="value" v-slot="{ weekDays, grid }">
    <RangeCalendar.Header>
      <RangeCalendar.Prev />
      <RangeCalendar.Heading />
      <RangeCalendar.Next />
    </RangeCalendar.Header>

    <RangeCalendar.Grid v-for="month in grid" :key="month.value.toString()">
      <RangeCalendar.GridHead>
        <RangeCalendar.GridRow>
          <RangeCalendar.HeadCell v-for="day in weekDays" :key="day">
            {{ day }}
          </RangeCalendar.HeadCell>
        </RangeCalendar.GridRow>
      </RangeCalendar.GridHead>
      <RangeCalendar.GridBody>
        <RangeCalendar.GridRow
          v-for="(week, i) in month.rows"
          :key="`week-${i}`"
        >
          <RangeCalendar.Cell
            v-for="weekDate in week"
            :key="weekDate.toString()"
            :date="weekDate"
          >
            <RangeCalendar.CellTrigger :day="weekDate" :month="month.value" />
          </RangeCalendar.Cell>
        </RangeCalendar.GridRow>
      </RangeCalendar.GridBody>
    </RangeCalendar.Grid>
  </RangeCalendar>
</template>
```

## Two Months

```vue
<template>
  <RangeCalendar v-model="value" :number-of-months="2" />
</template>
```

## Non-Contiguous Ranges

```vue
<template>
  <RangeCalendar v-model="value" allow-non-contiguous-ranges :is-date-unavailable="isWeekend" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `{ start?: DateValue; end?: DateValue }` | — | Selected range (use `v-model`) |
| `defaultValue` | `{ start?: DateValue; end?: DateValue }` | — | Uncontrolled initial range |
| `placeholder` | `DateValue` | — | Focused month when empty |
| `minValue` | `DateValue` | — | Earliest selectable date |
| `maxValue` | `DateValue` | — | Latest selectable date |
| `locale` | `string` | — | BCP-47 locale |
| `isDateDisabled` | `(date: DateValue) => boolean` | — | Mark dates disabled |
| `isDateUnavailable` | `(date: DateValue) => boolean` | — | Mark dates unavailable |
| `disabled` | `boolean` | `false` | Disable the calendar |
| `readonly` | `boolean` | `false` | Prevent changes |
| `fixedWeeks` | `boolean` | `false` | Always render 6 week rows |
| `numberOfMonths` | `number` | `1` | Months shown at once |
| `weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | First day of week |
| `allowNonContiguousRanges` | `boolean` | `false` | Allow ranges that span unavailable dates |
| `class` | `string` | — | Extra classes on the root |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `{ start, end }` | Fired when the range changes |
| `update:placeholder` | `DateValue` | Fired when the focused month changes |

## Sub-components

Mirrors `Calendar`: `Header`, `Heading`, `Prev`, `Next`, `Grid`, `GridHead`, `GridBody`, `GridRow`, `HeadCell`, `Cell`, `CellTrigger`, `CellIndicator`.
