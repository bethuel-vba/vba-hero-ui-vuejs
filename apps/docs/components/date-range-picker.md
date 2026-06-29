# Date Range Picker

A start/end date input with a popover range calendar, built on
`@internationalized/date` values.

## Import

```ts
import { DateRangePicker } from 'vba-heroui-vue'
```

::: tip Installing date values
Construct values with `@internationalized/date`:

```bash
npm install @internationalized/date
```
:::

`DateRangePicker` is compound. Key parts:

| Part | Description |
|------|-------------|
| `DateRangePicker.Root` | State + popover container (`v-model`) |
| `DateRangePicker.Field` | Segmented input shell |
| `DateRangePicker.Input` | One segment (`:part` + `:type` of `start`/`end`) |
| `DateRangePicker.RangeSeparator` | Separator between start and end segments |
| `DateRangePicker.Trigger` / `TriggerIndicator` | Opens the calendar |
| `DateRangePicker.Content` | Popover body |
| `DateRangePicker.Calendar` | Range calendar root |
| `Header` / `Heading` / `Prev` / `Next` | Calendar navigation |
| `Grid` / `GridHead` / `GridBody` / `GridRow` | Calendar grid |
| `HeadCell` / `Cell` / `CellTrigger` | Day cells |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DateRangePicker } from 'vba-heroui-vue'
import { parseDate, type DateValue } from '@internationalized/date'

const value = ref<{ start: DateValue | undefined; end: DateValue | undefined }>({
  start: parseDate('2024-01-01'),
  end: parseDate('2024-01-07'),
})
</script>

<template>
  <DateRangePicker v-model="value">
    <DateRangePicker.Field>
      <template #default="{ segments }">
        <template v-for="type in (['start', 'end'] as const)" :key="type">
          <DateRangePicker.Input
            v-for="segment in segments[type]"
            :key="`${type}-${segment.part}`"
            :type="type"
            :part="segment.part"
          >
            {{ segment.value }}
          </DateRangePicker.Input>
          <DateRangePicker.RangeSeparator v-if="type === 'start'" />
        </template>
      </template>
      <DateRangePicker.Trigger />
    </DateRangePicker.Field>

    <DateRangePicker.Content>
      <DateRangePicker.Calendar>
        <template #default="{ weekDays, grid }">
          <DateRangePicker.Header>
            <DateRangePicker.Prev />
            <DateRangePicker.Heading />
            <DateRangePicker.Next />
          </DateRangePicker.Header>

          <DateRangePicker.Grid v-for="month in grid" :key="month.value.toString()">
            <DateRangePicker.GridHead>
              <DateRangePicker.GridRow>
                <DateRangePicker.HeadCell v-for="day in weekDays" :key="day">
                  {{ day }}
                </DateRangePicker.HeadCell>
              </DateRangePicker.GridRow>
            </DateRangePicker.GridHead>
            <DateRangePicker.GridBody>
              <DateRangePicker.GridRow
                v-for="(week, i) in month.rows"
                :key="`week-${i}`"
              >
                <DateRangePicker.Cell
                  v-for="(date, d) in week"
                  :key="date.toString() ?? d"
                  :date="date"
                >
                  <DateRangePicker.CellTrigger :day="date" :month="month.value" />
                </DateRangePicker.Cell>
              </DateRangePicker.GridRow>
            </DateRangePicker.GridBody>
          </DateRangePicker.Grid>
        </template>
      </DateRangePicker.Calendar>
    </DateRangePicker.Content>
  </DateRangePicker>
</template>
```

## Non-contiguous ranges

```vue
<template>
  <DateRangePicker
    v-model="value"
    allow-non-contiguous-ranges
    :is-date-unavailable="(d) => d.day === 15"
  >
    …
  </DateRangePicker>
</template>
```

## Props

Forwarded to `DateRangePicker.Root`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `{ start?: DateValue; end?: DateValue }` | — | Controlled range (`v-model`) |
| `defaultValue` | `{ start?: DateValue; end?: DateValue }` | — | Uncontrolled initial range |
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
| `allowNonContiguousRanges` | `boolean` | — | Allow ranges spanning unavailable dates |
| `disabled` | `boolean` | — | Disable the picker |
| `readonly` | `boolean` | — | Make the field read-only |
| `required` | `boolean` | — | Mark as required |
| `name` | `string` | — | Form field name |
| `id` | `string` | — | Element id |

### DateRangePicker.Input

| Prop | Type | Description |
|------|------|-------------|
| `part` | `string` | Segment part from the `segments` slot data |
| `type` | `'start' \| 'end'` | Which side of the range the segment belongs to |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `{ start?: DateValue; end?: DateValue }` | Fired on selection |
| `update:placeholder` | `DateValue` | Fired when the displayed month navigates |
| `update:open` | `boolean` | Fired when the popover opens/closes |

## Customization

Parts ship with BEM classes (`date-range-picker`, `date-range-picker__trigger`,
`date-range-picker__popover`, `range-calendar__*`). Pass a `class` to any part
or override those styles in your theme.
