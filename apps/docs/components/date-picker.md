# Date Picker

A date input with a popover calendar, built on `@internationalized/date` values.

## Import

```ts
import { DatePicker } from 'vba-heroui-vue'
```

::: tip Installing date values
Construct values with `@internationalized/date`:

```bash
npm install @internationalized/date
```
:::

`DatePicker` is a compound component. The most-used parts:

| Part | Description |
|------|-------------|
| `DatePicker.Root` | State + popover container (`v-model`) |
| `DatePicker.Field` | Segmented input shell |
| `DatePicker.Input` | One editable segment (`:part`) |
| `DatePicker.Trigger` / `DatePicker.TriggerIndicator` | Button that opens the calendar |
| `DatePicker.Content` | Popover body |
| `DatePicker.Calendar` | Calendar root |
| `DatePicker.Header` / `Heading` / `Prev` / `Next` | Calendar navigation |
| `DatePicker.Grid` / `GridHead` / `GridBody` / `GridRow` | Calendar grid |
| `DatePicker.HeadCell` / `Cell` / `CellTrigger` | Day cells |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DatePicker } from 'vba-heroui-vue'
import { parseDate, type DateValue } from '@internationalized/date'

const value = ref<DateValue | null>(parseDate('2024-01-01'))
</script>

<template>
  <DatePicker v-model="value">
    <DatePicker.Field>
      <template #default="{ segments }">
        <DatePicker.Input
          v-for="segment in segments"
          :key="segment.part"
          :part="segment.part"
        >
          {{ segment.value }}
        </DatePicker.Input>
      </template>
      <DatePicker.Trigger />
    </DatePicker.Field>

    <DatePicker.Content>
      <DatePicker.Calendar>
        <template #default="{ weekDays, grid }">
          <DatePicker.Header>
            <DatePicker.Prev />
            <DatePicker.Heading />
            <DatePicker.Next />
          </DatePicker.Header>

          <DatePicker.Grid v-for="month in grid" :key="month.value.toString()">
            <DatePicker.GridHead>
              <DatePicker.GridRow>
                <DatePicker.HeadCell v-for="day in weekDays" :key="day">
                  {{ day }}
                </DatePicker.HeadCell>
              </DatePicker.GridRow>
            </DatePicker.GridHead>
            <DatePicker.GridBody>
              <DatePicker.GridRow
                v-for="(week, i) in month.rows"
                :key="`week-${i}`"
              >
                <DatePicker.Cell
                  v-for="(date, d) in week"
                  :key="date.toString() ?? d"
                  :date="date"
                >
                  <DatePicker.CellTrigger :day="date" :month="month.value" />
                </DatePicker.Cell>
              </DatePicker.GridRow>
            </DatePicker.GridBody>
          </DatePicker.Grid>
        </template>
      </DatePicker.Calendar>
    </DatePicker.Content>
  </DatePicker>
</template>
```

## Constraints

```vue
<template>
  <DatePicker
    v-model="value"
    :min-value="parseDate('2024-01-01')"
    :max-value="parseDate('2024-12-31')"
    :is-date-disabled="(d) => d.day === 1"
  >
    …
  </DatePicker>
</template>
```

## Props

Forwarded to `DatePicker.Root`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `DateValue \| null` | — | Controlled value (`v-model`) |
| `defaultValue` | `DateValue` | — | Uncontrolled initial value |
| `placeholder` | `DateValue` | — | Placeholder date controlling segments/calendar |
| `open` | `boolean` | — | Controlled popover open state |
| `defaultOpen` | `boolean` | — | Uncontrolled initial open state |
| `minValue` | `DateValue` | — | Earliest selectable date |
| `maxValue` | `DateValue` | — | Latest selectable date |
| `locale` | `string` | — | Locale used for formatting |
| `hourCycle` | `12 \| 24` | — | Hour display cycle |
| `granularity` | `'day' \| 'hour' \| 'minute' \| 'second'` | — | Smallest editable unit |
| `hideTimeZone` | `boolean` | — | Hide the time-zone segment |
| `isDateDisabled` | `(date: DateValue) => boolean` | — | Disable specific dates |
| `isDateUnavailable` | `(date: DateValue) => boolean` | — | Mark dates unavailable |
| `disabled` | `boolean` | — | Disable the picker |
| `readonly` | `boolean` | — | Make the field read-only |
| `required` | `boolean` | — | Mark as required |
| `name` | `string` | — | Form field name |
| `id` | `string` | — | Element id |

### DatePicker.Input

| Prop | Type | Description |
|------|------|-------------|
| `part` | `string` | Segment part from the `segments` slot data |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `DateValue \| undefined` | Fired on selection |
| `update:placeholder` | `DateValue` | Fired when the displayed month navigates |
| `update:open` | `boolean` | Fired when the popover opens/closes |

## Customization

Calendar and trigger parts ship with BEM classes (`date-picker`,
`date-picker__trigger`, `date-picker__popover`, `calendar__*`). Pass a `class`
to any part or override those styles in your theme.
