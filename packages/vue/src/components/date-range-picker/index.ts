import { defineComponent, h } from 'vue'
import {
  DateRangePickerField,
  DateRangePickerInput,
  DateRangePickerTrigger,
  DateRangePickerContent,
  DateRangePickerCalendar,
  DateRangePickerHeader,
  DateRangePickerHeading,
  DateRangePickerPrev,
  DateRangePickerNext,
  DateRangePickerGrid,
  DateRangePickerGridHead,
  DateRangePickerGridBody,
  DateRangePickerGridRow,
  DateRangePickerHeadCell,
  DateRangePickerCell,
  DateRangePickerCellTrigger,
} from 'reka-ui'
import DateRangePicker from './DateRangePicker.vue'

const chevron = (d: string) =>
  h('svg', { viewBox: '0 0 16 16', fill: 'currentColor', class: 'range-calendar__nav-button-icon', 'aria-hidden': 'true' }, [
    h('path', { 'fill-rule': 'evenodd', d, 'clip-rule': 'evenodd' }),
  ])
const chevronLeft = () => chevron('M10.78 4.22a.75.75 0 0 1 0 1.06L8.06 8l2.72 2.72a.75.75 0 1 1-1.06 1.06L6.47 8.53a.75.75 0 0 1 0-1.06l3.25-3.25a.75.75 0 0 1 1.06 0Z')
const chevronRight = () => chevron('M5.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L7.94 8 5.22 5.28a.75.75 0 0 1 0-1.06Z')

const calendarIcon = () =>
  h('svg', { viewBox: '0 0 16 16', fill: 'currentColor', width: '1em', height: '1em', 'aria-hidden': 'true' }, [
    h('path', { d: 'M5 1.75a.75.75 0 0 0-1.5 0V3h-.75A1.75 1.75 0 0 0 1 4.75v8.5C1 14.216 1.784 15 2.75 15h10.5A1.75 1.75 0 0 0 15 13.25v-8.5A1.75 1.75 0 0 0 13.25 3h-.75V1.75a.75.75 0 0 0-1.5 0V3H5V1.75ZM2.5 6h11v7.25a.25.25 0 0 1-.25.25H2.75a.25.25 0 0 1-.25-.25V6Z' }),
  ])

const Field = defineComponent({
  name: 'DateRangePickerField',
  setup(_, { slots, attrs }) {
    return () =>
      h(DateRangePickerField, { class: 'date-input-group', 'data-slot': 'date-input-group', ...attrs }, { default: (s: Record<string, unknown>) => slots.default?.(s) })
  },
})

const InputPart = defineComponent({
  name: 'DateRangePickerInput',
  props: { part: { type: String, required: true }, type: { type: String, required: true } },
  setup(props, { slots, attrs }) {
    return () =>
      h(
        DateRangePickerInput as never,
        { part: props.part, type: props.type, class: 'date-input-group__segment', 'data-slot': 'date-input-group-segment', ...attrs },
        () => slots.default?.(),
      )
  },
})

const RangeSeparator = defineComponent({
  name: 'DateRangePickerRangeSeparator',
  setup(_, { slots, attrs }) {
    return () => h('span', { class: 'date-range-picker__range-separator', 'aria-hidden': 'true', ...attrs }, slots.default?.() ?? '–')
  },
})

const Trigger = defineComponent({
  name: 'DateRangePickerTrigger',
  setup(_, { slots, attrs }) {
    return () =>
      h(DateRangePickerTrigger, { class: 'date-range-picker__trigger', 'data-slot': 'date-range-picker-trigger', ...attrs }, () =>
        slots.default?.() ?? h('span', { class: 'date-range-picker__trigger-indicator', 'aria-hidden': 'true' }, calendarIcon()),
      )
  },
})

const TriggerIndicator = defineComponent({
  name: 'DateRangePickerTriggerIndicator',
  setup(_, { slots, attrs }) {
    return () => h('span', { class: 'date-range-picker__trigger-indicator', 'aria-hidden': 'true', 'data-slot': 'date-range-picker-trigger-indicator', ...attrs }, slots.default?.() ?? calendarIcon())
  },
})

const Content = defineComponent({
  name: 'DateRangePickerContent',
  setup(_, { slots, attrs }) {
    return () => h(DateRangePickerContent, { class: 'date-range-picker__popover', 'data-slot': 'date-range-picker-popover', sideOffset: 4, ...attrs }, () => slots.default?.())
  },
})

const Calendar = defineComponent({
  name: 'DateRangePickerCalendar',
  setup(_, { slots, attrs }) {
    return () => h(DateRangePickerCalendar, { class: 'range-calendar', 'data-slot': 'range-calendar', ...attrs }, { default: (s: Record<string, unknown>) => slots.default?.(s) })
  },
})

const Header = defineComponent({
  name: 'DateRangePickerCalendarHeader',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerHeader, { class: 'range-calendar__header', 'data-slot': 'range-calendar-header', ...attrs }, () => slots.default?.()),
})
const Heading = defineComponent({
  name: 'DateRangePickerCalendarHeading',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerHeading, { class: 'range-calendar__heading', 'data-slot': 'range-calendar-heading', ...attrs }, { default: (s: { headingValue: string }) => slots.default?.(s) ?? s.headingValue }),
})
const Prev = defineComponent({
  name: 'DateRangePickerCalendarPrev',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerPrev, { class: 'range-calendar__nav-button', 'data-slot': 'range-calendar-nav-button', ...attrs }, () => slots.default?.() ?? chevronLeft()),
})
const Next = defineComponent({
  name: 'DateRangePickerCalendarNext',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerNext, { class: 'range-calendar__nav-button', 'data-slot': 'range-calendar-nav-button', ...attrs }, () => slots.default?.() ?? chevronRight()),
})
const Grid = defineComponent({
  name: 'DateRangePickerCalendarGrid',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerGrid, { class: 'range-calendar__grid', 'data-slot': 'range-calendar-grid', ...attrs }, () => slots.default?.()),
})
const GridHead = defineComponent({
  name: 'DateRangePickerCalendarGridHead',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerGridHead, { class: 'range-calendar__grid-header', 'data-slot': 'range-calendar-grid-header', ...attrs }, () => slots.default?.()),
})
const GridBody = defineComponent({
  name: 'DateRangePickerCalendarGridBody',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerGridBody, { class: 'range-calendar__grid-body', 'data-slot': 'range-calendar-grid-body', ...attrs }, () => slots.default?.()),
})
const GridRow = defineComponent({
  name: 'DateRangePickerCalendarGridRow',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerGridRow, { class: 'range-calendar__grid-row', 'data-slot': 'range-calendar-grid-row', ...attrs }, () => slots.default?.()),
})
const HeadCell = defineComponent({
  name: 'DateRangePickerCalendarHeadCell',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerHeadCell, { class: 'range-calendar__header-cell', 'data-slot': 'range-calendar-header-cell', ...attrs }, () => slots.default?.()),
})
const Cell = defineComponent({
  name: 'DateRangePickerCalendarCell',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerCell as never, { class: 'range-calendar__cell', 'data-slot': 'range-calendar-cell', ...attrs }, () => slots.default?.()),
})
const CellTrigger = defineComponent({
  name: 'DateRangePickerCalendarCellTrigger',
  setup: (_, { slots, attrs }) => () => h(DateRangePickerCellTrigger as never, { class: 'range-calendar__cell-button', 'data-slot': 'range-calendar-cell-button', ...attrs }, { default: (s: Record<string, unknown>) => slots.default?.(s) }),
})
const CellIndicator = defineComponent({
  name: 'DateRangePickerCalendarCellIndicator',
  setup: (_, { slots, attrs }) => () => h('span', { class: 'range-calendar__cell-indicator', 'aria-hidden': 'true', 'data-slot': 'range-calendar-cell-indicator', ...attrs }, slots.default?.()),
})

const CompoundDateRangePicker = Object.assign(DateRangePicker, {
  Root: DateRangePicker,
  Field,
  Input: InputPart,
  RangeSeparator,
  Trigger,
  TriggerIndicator,
  Content,
  Calendar,
  Header,
  Heading,
  Prev,
  Next,
  Grid,
  GridHead,
  GridBody,
  GridRow,
  HeadCell,
  Cell,
  CellTrigger,
  CellIndicator,
})

export {
  CompoundDateRangePicker as DateRangePicker,
  Field as DateRangePickerField,
  InputPart as DateRangePickerInput,
  RangeSeparator as DateRangePickerRangeSeparator,
  Trigger as DateRangePickerTrigger,
  TriggerIndicator as DateRangePickerTriggerIndicator,
  Content as DateRangePickerContent,
  Calendar as DateRangePickerCalendar,
  Header as DateRangePickerHeader,
  Heading as DateRangePickerHeading,
  Prev as DateRangePickerPrev,
  Next as DateRangePickerNext,
  Grid as DateRangePickerGrid,
  GridHead as DateRangePickerGridHead,
  GridBody as DateRangePickerGridBody,
  GridRow as DateRangePickerGridRow,
  HeadCell as DateRangePickerHeadCell,
  Cell as DateRangePickerCell,
  CellTrigger as DateRangePickerCellTrigger,
  CellIndicator as DateRangePickerCellIndicator,
}
