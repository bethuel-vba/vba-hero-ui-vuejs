# Calendar

A composable date calendar built on reka-ui's `CalendarRoot`. Values are `@internationalized/date` objects.

## Import

```ts
import { Calendar } from 'vba-heroui-vue'
```

If you construct date values yourself, install the date package:

```bash
npm install @internationalized/date
```

## Usage

The calendar is a compound component: the root manages state and exposes grid data through its default slot, while the parts render the header, navigation, and day grid.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Calendar } from 'vba-heroui-vue'
import { type DateValue, parseDate } from '@internationalized/date'

const value = ref<DateValue>(parseDate('2026-06-15'))
</script>

<template>
  <Calendar v-model="value" v-slot="{ weekDays, grid }">
    <Calendar.Header>
      <Calendar.Prev />
      <Calendar.Heading />
      <Calendar.Next />
    </Calendar.Header>

    <Calendar.Grid v-for="month in grid" :key="month.value.toString()">
      <Calendar.GridHead>
        <Calendar.GridRow>
          <Calendar.HeadCell v-for="day in weekDays" :key="day">
            {{ day }}
          </Calendar.HeadCell>
        </Calendar.GridRow>
      </Calendar.GridHead>
      <Calendar.GridBody>
        <Calendar.GridRow
          v-for="(week, i) in month.rows"
          :key="`week-${i}`"
        >
          <Calendar.Cell
            v-for="weekDate in week"
            :key="weekDate.toString()"
            :date="weekDate"
          >
            <Calendar.CellTrigger :day="weekDate" :month="month.value" />
          </Calendar.Cell>
        </Calendar.GridRow>
      </Calendar.GridBody>
    </Calendar.Grid>
  </Calendar>
</template>
```

## Multiple Months

```vue
<template>
  <Calendar v-model="value" :number-of-months="2" />
</template>
```

## Disabling Dates

Use `minValue`/`maxValue` for a range, or `isDateDisabled` / `isDateUnavailable` for custom logic.

```vue
<script setup lang="ts">
import { today, getLocalTimeZone } from '@internationalized/date'

const now = today(getLocalTimeZone())
const isWeekend = (date) => date.toDate(getLocalTimeZone()).getDay() % 6 === 0
</script>

<template>
  <Calendar :min-value="now" :is-date-unavailable="isWeekend" />
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `DateValue \| null` | — | Selected date (use `v-model`) |
| `defaultValue` | `DateValue` | — | Uncontrolled initial value |
| `placeholder` | `DateValue` | — | Focused month when no value is set |
| `minValue` | `DateValue` | — | Earliest selectable date |
| `maxValue` | `DateValue` | — | Latest selectable date |
| `locale` | `string` | — | BCP-47 locale for formatting |
| `isDateDisabled` | `(date: DateValue) => boolean` | — | Mark dates as disabled |
| `isDateUnavailable` | `(date: DateValue) => boolean` | — | Mark dates as unavailable |
| `disabled` | `boolean` | `false` | Disable the whole calendar |
| `readonly` | `boolean` | `false` | Prevent value changes |
| `preventDeselect` | `boolean` | `false` | Keep a value always selected |
| `fixedWeeks` | `boolean` | `false` | Always render 6 week rows |
| `numberOfMonths` | `number` | `1` | Months shown at once |
| `weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | First day of week (0 = Sunday) |
| `class` | `string` | — | Extra classes on the root |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `DateValue \| undefined` | Fired when the selection changes |
| `update:placeholder` | `DateValue` | Fired when the focused month changes |

## Sub-components

| Component | Description |
|-----------|-------------|
| `Calendar.Header` | Top bar containing nav + heading |
| `Calendar.Heading` | Current month/year label (slot exposes `headingValue`) |
| `Calendar.Prev` / `Calendar.Next` | Previous/next month buttons |
| `Calendar.Grid` | A month grid (`table`) |
| `Calendar.GridHead` / `Calendar.GridBody` | Grid sections |
| `Calendar.GridRow` | A week row |
| `Calendar.HeadCell` | Weekday label cell |
| `Calendar.Cell` | A day cell wrapper (`:date`) |
| `Calendar.CellTrigger` | Selectable day button (`:day`, `:month`) |
| `Calendar.CellIndicator` | Decorative marker inside a cell |
