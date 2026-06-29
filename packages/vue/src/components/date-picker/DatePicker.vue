<script setup lang="ts">
import { computed } from 'vue'
import { DatePickerRoot } from 'reka-ui'
import type { DateValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  modelValue?: DateValue | null
    defaultValue?: DateValue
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
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    name?: string
    id?: string
    class?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: DateValue | undefined]
  'update:placeholder': [value: DateValue]
  'update:open': [value: boolean]
}>()

/**
 * Only forward props that are actually set. Binding reka's `open`/`modelValue`/
 * etc. to `undefined` puts the root into a broken half-controlled state where the
 * popover never opens. Omitting them keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = [
    'modelValue', 'defaultValue', 'placeholder', 'open', 'defaultOpen',
    'minValue', 'maxValue', 'locale', 'hourCycle', 'granularity', 'hideTimeZone',
    'isDateDisabled', 'isDateUnavailable', 'disabled', 'readonly', 'required', 'name', 'id',
  ] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <DatePickerRoot
    v-slot="slotProps"
    v-bind="rootProps"
    :class="cn('date-picker', props.class)"
    data-slot="date-picker"
    @update:model-value="emit('update:modelValue', $event)"
    @update:placeholder="emit('update:placeholder', $event)"
    @update:open="emit('update:open', $event)"
  >
    <slot v-bind="slotProps" />
  </DatePickerRoot>
</template>
