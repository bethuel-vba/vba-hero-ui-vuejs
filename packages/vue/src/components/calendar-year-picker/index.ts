import { defineComponent, h } from 'vue'
import { YearPickerGrid, YearPickerGridBody, YearPickerGridRow, YearPickerCell, YearPickerCellTrigger } from 'reka-ui'
import YearPicker from './YearPicker.vue'

/**
 * Toggle trigger that replaces the calendar heading. Open state is driven by the
 * parent (e.g. Calendar header) via the `open` prop and a click handler.
 */
const YearPickerTrigger = defineComponent({
  name: 'CalendarYearPickerTrigger',
  props: { open: { type: Boolean, default: false } },
  emits: ['toggle'],
  setup(props, { slots, attrs, emit }) {
    return () =>
      h(
        'button',
        {
          type: 'button',
          class: 'calendar-year-picker__trigger',
          'data-slot': 'calendar-year-picker-trigger',
          'data-open': props.open ? 'true' : undefined,
          'aria-expanded': props.open,
          onClick: () => emit('toggle'),
          ...attrs,
        },
        slots.default?.(),
      )
  },
})

const YearPickerTriggerHeading = defineComponent({
  name: 'CalendarYearPickerTriggerHeading',
  setup(_, { slots, attrs }) {
    return () => h('span', { class: 'calendar-year-picker__trigger-heading', 'data-slot': 'calendar-year-picker-trigger-heading', ...attrs }, slots.default?.())
  },
})

const YearPickerTriggerIndicator = defineComponent({
  name: 'CalendarYearPickerTriggerIndicator',
  setup(_, { slots, attrs }) {
    return () =>
      h(
        'span',
        { class: 'calendar-year-picker__trigger-indicator', 'aria-hidden': 'true', 'data-slot': 'calendar-year-picker-trigger-indicator', ...attrs },
        slots.default?.() ??
          h('svg', { viewBox: '0 0 16 16', fill: 'currentColor', width: '1em', height: '1em' }, [
            h('path', { 'fill-rule': 'evenodd', d: 'M5.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 0 1-1.06-1.06L7.94 8 5.22 5.28a.75.75 0 0 1 0-1.06Z', 'clip-rule': 'evenodd' }),
          ]),
      )
  },
})

const YearPickerGridPart = defineComponent({
  name: 'CalendarYearPickerGrid',
  setup(_, { slots, attrs }) {
    return () => h(YearPickerGrid, { class: 'calendar-year-picker__year-grid', 'data-slot': 'calendar-year-picker-grid', ...attrs }, () => slots.default?.())
  },
})

const YearPickerGridBodyPart = defineComponent({
  name: 'CalendarYearPickerGridBody',
  setup(_, { slots, attrs }) {
    return () => h(YearPickerGridBody, { ...attrs }, () => slots.default?.())
  },
})

const YearPickerGridRowPart = defineComponent({
  name: 'CalendarYearPickerGridRow',
  setup(_, { slots, attrs }) {
    return () => h(YearPickerGridRow, { ...attrs }, () => slots.default?.())
  },
})

const YearPickerCellPart = defineComponent({
  name: 'CalendarYearPickerCell',
  setup(_, { slots, attrs }) {
    return () => h(YearPickerCell as never, { ...attrs }, () => slots.default?.())
  },
})

const YearPickerCellTriggerPart = defineComponent({
  name: 'CalendarYearPickerCellTrigger',
  setup(_, { slots, attrs }) {
    return () =>
      h(
        YearPickerCellTrigger as never,
        { class: 'calendar-year-picker__year-cell', 'data-slot': 'calendar-year-picker-year-cell', ...attrs },
        { default: (s: Record<string, unknown>) => slots.default?.(s) },
      )
  },
})

const CompoundYearPicker = Object.assign(YearPicker, {
  Root: YearPicker,
  Trigger: YearPickerTrigger,
  TriggerHeading: YearPickerTriggerHeading,
  TriggerIndicator: YearPickerTriggerIndicator,
  Grid: YearPickerGridPart,
  GridBody: YearPickerGridBodyPart,
  GridRow: YearPickerGridRowPart,
  Cell: YearPickerCellPart,
  CellTrigger: YearPickerCellTriggerPart,
})

export {
  CompoundYearPicker as CalendarYearPicker,
  CompoundYearPicker as YearPicker,
  YearPickerTrigger as CalendarYearPickerTrigger,
  YearPickerTriggerHeading as CalendarYearPickerTriggerHeading,
  YearPickerTriggerIndicator as CalendarYearPickerTriggerIndicator,
  YearPickerGridPart as CalendarYearPickerGrid,
  YearPickerGridBodyPart as CalendarYearPickerGridBody,
  YearPickerGridRowPart as CalendarYearPickerGridRow,
  YearPickerCellPart as CalendarYearPickerCell,
  YearPickerCellTriggerPart as CalendarYearPickerCellTrigger,
}
