import { defineComponent, h } from 'vue'
import {
  CalendarHeader,
  CalendarHeading,
  CalendarGrid,
  CalendarGridHead,
  CalendarGridBody,
  CalendarGridRow,
  CalendarHeadCell,
  CalendarCell,
  CalendarCellTrigger,
  CalendarPrev,
  CalendarNext,
} from 'reka-ui'
import Calendar from './Calendar.vue'

const chevron = (d: string, cls: string) =>
  h('svg', { viewBox: '0 0 16 16', fill: 'currentColor', class: cls, 'aria-hidden': 'true', 'data-slot': 'calendar-nav-button-icon' }, [
    h('path', { 'fill-rule': 'evenodd', d, 'clip-rule': 'evenodd' }),
  ])
const chevronLeft = () => chevron('M10.78 4.22a.75.75 0 0 1 0 1.06L8.06 8l2.72 2.72a.75.75 0 1 1-1.06 1.06L6.47 8.53a.75.75 0 0 1 0-1.06l3.25-3.25a.75.75 0 0 1 1.06 0Z', 'calendar__nav-button-icon')
const chevronRight = () => chevron('M5.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L7.94 8 5.22 5.28a.75.75 0 0 1 0-1.06Z', 'calendar__nav-button-icon')

const CalendarHeaderPart = defineComponent({
  name: 'CalendarHeaderPart',
  setup(_, { slots, attrs }) {
    return () => h(CalendarHeader, { class: 'calendar__header', 'data-slot': 'calendar-header', ...attrs }, () => slots.default?.())
  },
})

const CalendarHeadingPart = defineComponent({
  name: 'CalendarHeadingPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(
        CalendarHeading,
        { class: 'calendar__heading', 'data-slot': 'calendar-heading', ...attrs },
        { default: (s: { headingValue: string }) => slots.default?.(s) ?? s.headingValue },
      )
  },
})

const CalendarPrevPart = defineComponent({
  name: 'CalendarPrevPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(CalendarPrev, { class: 'calendar__nav-button', 'data-slot': 'calendar-nav-button', ...attrs }, () =>
        slots.default?.() ?? chevronLeft(),
      )
  },
})

const CalendarNextPart = defineComponent({
  name: 'CalendarNextPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(CalendarNext, { class: 'calendar__nav-button', 'data-slot': 'calendar-nav-button', ...attrs }, () =>
        slots.default?.() ?? chevronRight(),
      )
  },
})

const CalendarGridPart = defineComponent({
  name: 'CalendarGridPart',
  setup(_, { slots, attrs }) {
    return () => h(CalendarGrid, { class: 'calendar__grid', 'data-slot': 'calendar-grid', ...attrs }, () => slots.default?.())
  },
})

const CalendarGridHeadPart = defineComponent({
  name: 'CalendarGridHeadPart',
  setup(_, { slots, attrs }) {
    return () => h(CalendarGridHead, { class: 'calendar__grid-header', 'data-slot': 'calendar-grid-header', ...attrs }, () => slots.default?.())
  },
})

const CalendarGridBodyPart = defineComponent({
  name: 'CalendarGridBodyPart',
  setup(_, { slots, attrs }) {
    return () => h(CalendarGridBody, { class: 'calendar__grid-body', 'data-slot': 'calendar-grid-body', ...attrs }, () => slots.default?.())
  },
})

const CalendarGridRowPart = defineComponent({
  name: 'CalendarGridRowPart',
  setup(_, { slots, attrs }) {
    return () => h(CalendarGridRow, { class: 'calendar__grid-row', 'data-slot': 'calendar-grid-row', ...attrs }, () => slots.default?.())
  },
})

const CalendarHeadCellPart = defineComponent({
  name: 'CalendarHeadCellPart',
  setup(_, { slots, attrs }) {
    return () => h(CalendarHeadCell, { class: 'calendar__header-cell', 'data-slot': 'calendar-header-cell', ...attrs }, () => slots.default?.())
  },
})

const CalendarCellPart = defineComponent({
  name: 'CalendarCellPart',
  setup(_, { slots, attrs }) {
    return () => h(CalendarCell as never, { 'data-slot': 'calendar-cell-wrapper', ...attrs }, () => slots.default?.())
  },
})

const CalendarCellTriggerPart = defineComponent({
  name: 'CalendarCellTriggerPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(
        CalendarCellTrigger as never,
        { class: 'calendar__cell', 'data-slot': 'calendar-cell', ...attrs },
        { default: (s: Record<string, unknown>) => slots.default?.(s) },
      )
  },
})

const CalendarCellIndicatorPart = defineComponent({
  name: 'CalendarCellIndicatorPart',
  setup(_, { slots, attrs }) {
    return () =>
      h('span', { class: 'calendar__cell-indicator', 'aria-hidden': 'true', 'data-slot': 'calendar-cell-indicator', ...attrs }, slots.default?.())
  },
})

const CompoundCalendar = Object.assign(Calendar, {
  Root: Calendar,
  Header: CalendarHeaderPart,
  Heading: CalendarHeadingPart,
  Prev: CalendarPrevPart,
  Next: CalendarNextPart,
  Grid: CalendarGridPart,
  GridHead: CalendarGridHeadPart,
  GridBody: CalendarGridBodyPart,
  GridRow: CalendarGridRowPart,
  HeadCell: CalendarHeadCellPart,
  Cell: CalendarCellPart,
  CellTrigger: CalendarCellTriggerPart,
  CellIndicator: CalendarCellIndicatorPart,
})

export {
  CompoundCalendar as Calendar,
  CalendarHeaderPart as CalendarHeader,
  CalendarHeadingPart as CalendarHeading,
  CalendarPrevPart as CalendarPrev,
  CalendarNextPart as CalendarNext,
  CalendarGridPart as CalendarGrid,
  CalendarGridHeadPart as CalendarGridHead,
  CalendarGridBodyPart as CalendarGridBody,
  CalendarGridRowPart as CalendarGridRow,
  CalendarHeadCellPart as CalendarHeadCell,
  CalendarCellPart as CalendarCell,
  CalendarCellTriggerPart as CalendarCellTrigger,
  CalendarCellIndicatorPart as CalendarCellIndicator,
}
