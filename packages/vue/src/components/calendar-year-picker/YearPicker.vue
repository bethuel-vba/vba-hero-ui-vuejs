<script setup lang="ts">
import { YearPickerRoot } from 'reka-ui'
import type { DateValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = defineProps<{
  modelValue?: DateValue
    defaultValue?: DateValue
    placeholder?: DateValue
    minValue?: DateValue
    maxValue?: DateValue
    locale?: string
    disabled?: boolean
    readonly?: boolean
    isYearDisabled?: (date: DateValue) => boolean
    isYearUnavailable?: (date: DateValue) => boolean
    open?: boolean
    class?: string
}>()
const emit = defineEmits<{
  'update:modelValue': [value: DateValue | undefined]
  'update:placeholder': [value: DateValue]
}>()
</script>

<template>
  <YearPickerRoot
    v-slot="slotProps"
    :model-value="props.modelValue"
    :default-value="props.defaultValue"
    :placeholder="props.placeholder"
    :min-value="props.minValue"
    :max-value="props.maxValue"
    :locale="props.locale"
    :disabled="props.disabled"
    :readonly="props.readonly"
    :is-year-disabled="props.isYearDisabled"
    :is-year-unavailable="props.isYearUnavailable"
    :class="cn('calendar-year-picker', props.class)"
    :data-open="props.open ? 'true' : undefined"
    data-slot="calendar-year-picker"
    @update:model-value="emit('update:modelValue', $event as DateValue | undefined)"
    @update:placeholder="emit('update:placeholder', $event)"
  >
    <slot v-bind="slotProps" />
  </YearPickerRoot>
</template>
