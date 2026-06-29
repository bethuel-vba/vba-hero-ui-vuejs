import { defineComponent, h } from 'vue'
import {
  DatePickerField,
  DatePickerInput,
  DatePickerTrigger,
  DatePickerContent,
  DatePickerCalendar,
  DatePickerHeader,
  DatePickerHeading,
  DatePickerPrev,
  DatePickerNext,
  DatePickerGrid,
  DatePickerGridHead,
  DatePickerGridBody,
  DatePickerGridRow,
  DatePickerHeadCell,
  DatePickerCell,
  DatePickerCellTrigger,
} from 'reka-ui'
import DatePicker from './DatePicker.vue'

const chevron = (d: string) =>
  h('svg', { viewBox: '0 0 16 16', fill: 'currentColor', class: 'calendar__nav-button-icon', 'aria-hidden': 'true' }, [
    h('path', { 'fill-rule': 'evenodd', d, 'clip-rule': 'evenodd' }),
  ])
const chevronLeft = () => chevron('M10.78 4.22a.75.75 0 0 1 0 1.06L8.06 8l2.72 2.72a.75.75 0 1 1-1.06 1.06L6.47 8.53a.75.75 0 0 1 0-1.06l3.25-3.25a.75.75 0 0 1 1.06 0Z')
const chevronRight = () => chevron('M5.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L7.94 8 5.22 5.28a.75.75 0 0 1 0-1.06Z')

const calendarIcon = () =>
  h('svg', { viewBox: '0 0 16 16', fill: 'currentColor', width: '1em', height: '1em', 'aria-hidden': 'true' }, [
    h('path', { d: 'M5 1.75a.75.75 0 0 0-1.5 0V3h-.75A1.75 1.75 0 0 0 1 4.75v8.5C1 14.216 1.784 15 2.75 15h10.5A1.75 1.75 0 0 0 15 13.25v-8.5A1.75 1.75 0 0 0 13.25 3h-.75V1.75a.75.75 0 0 0-1.5 0V3H5V1.75ZM2.5 6h11v7.25a.25.25 0 0 1-.25.25H2.75a.25.25 0 0 1-.25-.25V6Z' }),
  ])

const Field = defineComponent({
  name: 'DatePickerField',
  setup(_, { slots, attrs }) {
    return () =>
      h(DatePickerField, { class: 'date-input-group', 'data-slot': 'date-input-group', ...attrs }, { default: (s: Record<string, unknown>) => slots.default?.(s) })
  },
})

const InputPart = defineComponent({
  name: 'DatePickerInput',
  props: { part: { type: String, required: true } },
  setup(props, { slots, attrs }) {
    return () =>
      h(DatePickerInput as never, { part: props.part, class: 'date-input-group__segment', 'data-slot': 'date-input-group-segment', ...attrs }, () => slots.default?.())
  },
})

const Trigger = defineComponent({
  name: 'DatePickerTrigger',
  setup(_, { slots, attrs }) {
    return () =>
      h(DatePickerTrigger, { class: 'date-picker__trigger', 'data-slot': 'date-picker-trigger', ...attrs }, () =>
        slots.default?.() ?? h('span', { class: 'date-picker__trigger-indicator', 'aria-hidden': 'true', 'data-slot': 'date-picker-trigger-indicator' }, calendarIcon()),
      )
  },
})

const TriggerIndicator = defineComponent({
  name: 'DatePickerTriggerIndicator',
  setup(_, { slots, attrs }) {
    return () => h('span', { class: 'date-picker__trigger-indicator', 'aria-hidden': 'true', 'data-slot': 'date-picker-trigger-indicator', ...attrs }, slots.default?.() ?? calendarIcon())
  },
})

const Content = defineComponent({
  name: 'DatePickerContent',
  setup(_, { slots, attrs }) {
    return () => h(DatePickerContent, { class: 'date-picker__popover', 'data-slot': 'date-picker-popover', sideOffset: 4, ...attrs }, () => slots.default?.())
  },
})

const Calendar = defineComponent({
  name: 'DatePickerCalendar',
  setup(_, { slots, attrs }) {
    return () => h(DatePickerCalendar, { class: 'calendar', 'data-slot': 'calendar', ...attrs }, { default: (s: Record<string, unknown>) => slots.default?.(s) })
  },
})

const Header = defineComponent({
  name: 'DatePickerCalendarHeader',
  setup: (_, { slots, attrs }) => () => h(DatePickerHeader, { class: 'calendar__header', 'data-slot': 'calendar-header', ...attrs }, () => slots.default?.()),
})
const Heading = defineComponent({
  name: 'DatePickerCalendarHeading',
  setup: (_, { slots, attrs }) => () => h(DatePickerHeading, { class: 'calendar__heading', 'data-slot': 'calendar-heading', ...attrs }, { default: (s: { headingValue: string }) => slots.default?.(s) ?? s.headingValue }),
})
const Prev = defineComponent({
  name: 'DatePickerCalendarPrev',
  setup: (_, { slots, attrs }) => () => h(DatePickerPrev, { class: 'calendar__nav-button', 'data-slot': 'calendar-nav-button', ...attrs }, () => slots.default?.() ?? chevronLeft()),
})
const Next = defineComponent({
  name: 'DatePickerCalendarNext',
  setup: (_, { slots, attrs }) => () => h(DatePickerNext, { class: 'calendar__nav-button', 'data-slot': 'calendar-nav-button', ...attrs }, () => slots.default?.() ?? chevronRight()),
})
const Grid = defineComponent({
  name: 'DatePickerCalendarGrid',
  setup: (_, { slots, attrs }) => () => h(DatePickerGrid, { class: 'calendar__grid', 'data-slot': 'calendar-grid', ...attrs }, () => slots.default?.()),
})
const GridHead = defineComponent({
  name: 'DatePickerCalendarGridHead',
  setup: (_, { slots, attrs }) => () => h(DatePickerGridHead, { class: 'calendar__grid-header', 'data-slot': 'calendar-grid-header', ...attrs }, () => slots.default?.()),
})
const GridBody = defineComponent({
  name: 'DatePickerCalendarGridBody',
  setup: (_, { slots, attrs }) => () => h(DatePickerGridBody, { class: 'calendar__grid-body', 'data-slot': 'calendar-grid-body', ...attrs }, () => slots.default?.()),
})
const GridRow = defineComponent({
  name: 'DatePickerCalendarGridRow',
  setup: (_, { slots, attrs }) => () => h(DatePickerGridRow, { class: 'calendar__grid-row', 'data-slot': 'calendar-grid-row', ...attrs }, () => slots.default?.()),
})
const HeadCell = defineComponent({
  name: 'DatePickerCalendarHeadCell',
  setup: (_, { slots, attrs }) => () => h(DatePickerHeadCell, { class: 'calendar__header-cell', 'data-slot': 'calendar-header-cell', ...attrs }, () => slots.default?.()),
})
const Cell = defineComponent({
  name: 'DatePickerCalendarCell',
  setup: (_, { slots, attrs }) => () => h(DatePickerCell as never, { 'data-slot': 'calendar-cell-wrapper', ...attrs }, () => slots.default?.()),
})
const CellTrigger = defineComponent({
  name: 'DatePickerCalendarCellTrigger',
  setup: (_, { slots, attrs }) => () => h(DatePickerCellTrigger as never, { class: 'calendar__cell', 'data-slot': 'calendar-cell', ...attrs }, { default: (s: Record<string, unknown>) => slots.default?.(s) }),
})
const CellIndicator = defineComponent({
  name: 'DatePickerCalendarCellIndicator',
  setup: (_, { slots, attrs }) => () => h('span', { class: 'calendar__cell-indicator', 'aria-hidden': 'true', 'data-slot': 'calendar-cell-indicator', ...attrs }, slots.default?.()),
})

const CompoundDatePicker = Object.assign(DatePicker, {
  Root: DatePicker,
  Field,
  Input: InputPart,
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
  CompoundDatePicker as DatePicker,
  Field as DatePickerField,
  InputPart as DatePickerInput,
  Trigger as DatePickerTrigger,
  TriggerIndicator as DatePickerTriggerIndicator,
  Content as DatePickerContent,
  Calendar as DatePickerCalendar,
  Header as DatePickerHeader,
  Heading as DatePickerHeading,
  Prev as DatePickerPrev,
  Next as DatePickerNext,
  Grid as DatePickerGrid,
  GridHead as DatePickerGridHead,
  GridBody as DatePickerGridBody,
  GridRow as DatePickerGridRow,
  HeadCell as DatePickerHeadCell,
  Cell as DatePickerCell,
  CellTrigger as DatePickerCellTrigger,
  CellIndicator as DatePickerCellIndicator,
}
