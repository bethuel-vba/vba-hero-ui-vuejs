import type { DateValue } from 'reka-ui'

/** A start/end date range used by RangeCalendar and DateRangePicker. */
export interface DateRange {
  start: DateValue | undefined
  end: DateValue | undefined
}
