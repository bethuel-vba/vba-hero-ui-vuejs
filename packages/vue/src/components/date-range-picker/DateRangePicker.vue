<script setup lang="ts">
import { computed } from 'vue'
import { DateRangePickerRoot } from 'reka-ui'
import type { DateValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'
import type { DateRange } from '../../types'

const props = defineProps<{
  modelValue?: DateRange
    defaultValue?: DateRange
    placeholder?: DateValue
    open?: boolean
    defaultOpen?: boolean
    minValue?: DateValue
    maxValue?: DateValue
    locale?: string
    hourCycle?: 12 | 24
    granularity?: 'day' | 'hour' | 'minute' | 'second'
    hideTimeZone?: boolean
    isDateDisabled?: (date: DateValue) => boolean
    isDateUnavailable?: (date: DateValue) => boolean
    allowNonContiguousRanges?: boolean
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    name?: string
    id?: string
    class?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: DateRange]
  'update:placeholder': [value: DateValue]
  'update:open': [value: boolean]
}>()

// Only forward set props — binding reka's open/modelValue to undefined breaks
// the uncontrolled popover (it never opens).
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = [
    'modelValue', 'defaultValue', 'placeholder', 'open', 'defaultOpen',
    'minValue', 'maxValue', 'locale', 'hourCycle', 'granularity', 'hideTimeZone',
    'isDateDisabled', 'isDateUnavailable', 'allowNonContiguousRanges',
    'disabled', 'readonly', 'required', 'name', 'id',
  ] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <DateRangePickerRoot
    v-slot="slotProps"
    v-bind="rootProps"
    :class="cn('date-range-picker', props.class)"
    data-slot="date-range-picker"
    @update:model-value="emit('update:modelValue', $event as DateRange)"
    @update:placeholder="emit('update:placeholder', $event)"
    @update:open="emit('update:open', $event)"
  >
    <slot v-bind="slotProps" />
  </DateRangePickerRoot>
</template>
