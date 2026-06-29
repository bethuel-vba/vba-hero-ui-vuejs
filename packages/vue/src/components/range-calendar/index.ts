import { defineComponent, h } from 'vue'
import {
  RangeCalendarHeader,
  RangeCalendarHeading,
  RangeCalendarGrid,
  RangeCalendarGridHead,
  RangeCalendarGridBody,
  RangeCalendarGridRow,
  RangeCalendarHeadCell,
  RangeCalendarCell,
  RangeCalendarCellTrigger,
  RangeCalendarPrev,
  RangeCalendarNext,
} from 'reka-ui'
import RangeCalendar from './RangeCalendar.vue'

const chevron = (d: string) =>
  h('svg', { viewBox: '0 0 16 16', fill: 'currentColor', class: 'range-calendar__nav-button-icon', 'aria-hidden': 'true', 'data-slot': 'range-calendar-nav-button-icon' }, [
    h('path', { 'fill-rule': 'evenodd', d, 'clip-rule': 'evenodd' }),
  ])
const chevronLeft = () => chevron('M10.78 4.22a.75.75 0 0 1 0 1.06L8.06 8l2.72 2.72a.75.75 0 1 1-1.06 1.06L6.47 8.53a.75.75 0 0 1 0-1.06l3.25-3.25a.75.75 0 0 1 1.06 0Z')
const chevronRight = () => chevron('M5.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L7.94 8 5.22 5.28a.75.75 0 0 1 0-1.06Z')

const RangeCalendarHeaderPart = defineComponent({
  name: 'RangeCalendarHeaderPart',
  setup(_, { slots, attrs }) {
    return () => h(RangeCalendarHeader, { class: 'range-calendar__header', 'data-slot': 'range-calendar-header', ...attrs }, () => slots.default?.())
  },
})

const RangeCalendarHeadingPart = defineComponent({
  name: 'RangeCalendarHeadingPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(
        RangeCalendarHeading,
        { class: 'range-calendar__heading', 'data-slot': 'range-calendar-heading', ...attrs },
        { default: (s: { headingValue: string }) => slots.default?.(s) ?? s.headingValue },
      )
  },
})

const RangeCalendarPrevPart = defineComponent({
  name: 'RangeCalendarPrevPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(RangeCalendarPrev, { class: 'range-calendar__nav-button', 'data-slot': 'range-calendar-nav-button', ...attrs }, () => slots.default?.() ?? chevronLeft())
  },
})

const RangeCalendarNextPart = defineComponent({
  name: 'RangeCalendarNextPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(RangeCalendarNext, { class: 'range-calendar__nav-button', 'data-slot': 'range-calendar-nav-button', ...attrs }, () => slots.default?.() ?? chevronRight())
  },
})

const RangeCalendarGridPart = defineComponent({
  name: 'RangeCalendarGridPart',
  setup(_, { slots, attrs }) {
    return () => h(RangeCalendarGrid, { class: 'range-calendar__grid', 'data-slot': 'range-calendar-grid', ...attrs }, () => slots.default?.())
  },
})

const RangeCalendarGridHeadPart = defineComponent({
  name: 'RangeCalendarGridHeadPart',
  setup(_, { slots, attrs }) {
    return () => h(RangeCalendarGridHead, { class: 'range-calendar__grid-header', 'data-slot': 'range-calendar-grid-header', ...attrs }, () => slots.default?.())
  },
})

const RangeCalendarGridBodyPart = defineComponent({
  name: 'RangeCalendarGridBodyPart',
  setup(_, { slots, attrs }) {
    return () => h(RangeCalendarGridBody, { class: 'range-calendar__grid-body', 'data-slot': 'range-calendar-grid-body', ...attrs }, () => slots.default?.())
  },
})

const RangeCalendarGridRowPart = defineComponent({
  name: 'RangeCalendarGridRowPart',
  setup(_, { slots, attrs }) {
    return () => h(RangeCalendarGridRow, { class: 'range-calendar__grid-row', 'data-slot': 'range-calendar-grid-row', ...attrs }, () => slots.default?.())
  },
})

const RangeCalendarHeadCellPart = defineComponent({
  name: 'RangeCalendarHeadCellPart',
  setup(_, { slots, attrs }) {
    return () => h(RangeCalendarHeadCell, { class: 'range-calendar__header-cell', 'data-slot': 'range-calendar-header-cell', ...attrs }, () => slots.default?.())
  },
})

const RangeCalendarCellPart = defineComponent({
  name: 'RangeCalendarCellPart',
  setup(_, { slots, attrs }) {
    return () => h(RangeCalendarCell as never, { class: 'range-calendar__cell', 'data-slot': 'range-calendar-cell', ...attrs }, () => slots.default?.())
  },
})

const RangeCalendarCellTriggerPart = defineComponent({
  name: 'RangeCalendarCellTriggerPart',
  setup(_, { slots, attrs }) {
    return () =>
      h(
        RangeCalendarCellTrigger as never,
        { class: 'range-calendar__cell-button', 'data-slot': 'range-calendar-cell-button', ...attrs },
        { default: (s: Record<string, unknown>) => slots.default?.(s) },
      )
  },
})

const RangeCalendarCellIndicatorPart = defineComponent({
  name: 'RangeCalendarCellIndicatorPart',
  setup(_, { slots, attrs }) {
    return () =>
      h('span', { class: 'range-calendar__cell-indicator', 'aria-hidden': 'true', 'data-slot': 'range-calendar-cell-indicator', ...attrs }, slots.default?.())
  },
})

const CompoundRangeCalendar = Object.assign(RangeCalendar, {
  Root: RangeCalendar,
  Header: RangeCalendarHeaderPart,
  Heading: RangeCalendarHeadingPart,
  Prev: RangeCalendarPrevPart,
  Next: RangeCalendarNextPart,
  Grid: RangeCalendarGridPart,
  GridHead: RangeCalendarGridHeadPart,
  GridBody: RangeCalendarGridBodyPart,
  GridRow: RangeCalendarGridRowPart,
  HeadCell: RangeCalendarHeadCellPart,
  Cell: RangeCalendarCellPart,
  CellTrigger: RangeCalendarCellTriggerPart,
  CellIndicator: RangeCalendarCellIndicatorPart,
})

export {
  CompoundRangeCalendar as RangeCalendar,
  RangeCalendarHeaderPart as RangeCalendarHeader,
  RangeCalendarHeadingPart as RangeCalendarHeading,
  RangeCalendarPrevPart as RangeCalendarPrev,
  RangeCalendarNextPart as RangeCalendarNext,
  RangeCalendarGridPart as RangeCalendarGrid,
  RangeCalendarGridHeadPart as RangeCalendarGridHead,
  RangeCalendarGridBodyPart as RangeCalendarGridBody,
  RangeCalendarGridRowPart as RangeCalendarGridRow,
  RangeCalendarHeadCellPart as RangeCalendarHeadCell,
  RangeCalendarCellPart as RangeCalendarCell,
  RangeCalendarCellTriggerPart as RangeCalendarCellTrigger,
  RangeCalendarCellIndicatorPart as RangeCalendarCellIndicator,
}
