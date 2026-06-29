<script setup lang="ts">
import { computed } from 'vue'
import { CalendarRoot } from 'reka-ui'
import type { DateValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  modelValue?: DateValue | null
    defaultValue?: DateValue
    placeholder?: DateValue
    minValue?: DateValue
    maxValue?: DateValue
    locale?: string
    isDateDisabled?: (date: DateValue) => boolean
    isDateUnavailable?: (date: DateValue) => boolean
    disabled?: boolean
    readonly?: boolean
    preventDeselect?: boolean
    fixedWeeks?: boolean
    numberOfMonths?: number
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6
    class?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: DateValue | undefined]
  'update:placeholder': [value: DateValue]
}>()

/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state where selection
 * silently breaks. Omitting them keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = [
    'modelValue', 'defaultValue', 'placeholder', 'minValue', 'maxValue', 'locale',
    'isDateDisabled', 'isDateUnavailable', 'disabled', 'readonly', 'preventDeselect',
    'fixedWeeks', 'numberOfMonths', 'weekStartsOn',
  ] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <CalendarRoot
    v-slot="slotProps"
    v-bind="rootProps"
    :class="cn('calendar', props.class)"
    data-slot="calendar"
    @update:model-value="emit('update:modelValue', $event)"
    @update:placeholder="emit('update:placeholder', $event)"
  >
    <slot v-bind="slotProps" />
  </CalendarRoot>
</template>
