<script setup lang="ts">
import { computed } from 'vue'
import { DateFieldRoot } from 'reka-ui'
import type { DateValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: DateValue
    defaultValue?: DateValue
    placeholder?: DateValue
    minValue?: DateValue
    maxValue?: DateValue
    locale?: string
    hourCycle?: 12 | 24
    granularity?: 'day' | 'hour' | 'minute' | 'second'
    hideTimeZone?: boolean
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    isDateUnavailable?: (date: DateValue) => boolean
    fullWidth?: boolean
    invalid?: boolean
    name?: string
    id?: string
    class?: string
}>(), { fullWidth: false })
const emit = defineEmits<{
  'update:modelValue': [value: DateValue | undefined]
  'update:placeholder': [value: DateValue]
}>()

/**
 * Only forward props that are actually set. Binding reka's `modelValue`/etc. to
 * `undefined` puts the root into a broken half-controlled state. Omitting them
 * keeps it cleanly uncontrolled.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  const keys = [
    'modelValue', 'defaultValue', 'placeholder', 'minValue', 'maxValue', 'locale',
    'hourCycle', 'granularity', 'hideTimeZone', 'disabled', 'readonly', 'required',
    'isDateUnavailable', 'name', 'id',
  ] as const
  for (const k of keys) {
    const v = (props as Record<string, unknown>)[k]
    if (v !== undefined && v !== null) p[k] = v
  }
  return p
})
</script>

<template>
  <DateFieldRoot
    v-slot="slotProps"
    v-bind="rootProps"
    :class="cn('date-field', props.fullWidth && 'date-field--full-width', props.class)"
    data-slot="date-field"
    :data-required="props.required ? 'true' : undefined"
    :data-invalid="props.invalid ? 'true' : undefined"
    @update:model-value="emit('update:modelValue', $event)"
    @update:placeholder="emit('update:placeholder', $event)"
  >
    <slot v-bind="slotProps" />
  </DateFieldRoot>
</template>
