<script setup lang="ts">
import { NumberFieldRoot, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: number
    defaultValue?: number
    min?: number
    max?: number
    step?: number
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    fullWidth?: boolean
    name?: string
    id?: string
    placeholder?: string
    formatOptions?: Intl.NumberFormatOptions
    locale?: string
    class?: string
}>(), {
  disabled: false,
  readonly: false,
  fullWidth: false,
})

const emit = defineEmits<{ 'update:modelValue': [value: number] }>()

const rootClass = computed(() => cn('number-field', props.fullWidth && 'number-field--full-width', props.class))
const groupClass = computed(() => cn('number-field__group', props.fullWidth && 'number-field__group--full-width'))
</script>

<template>
  <NumberFieldRoot
    :class="rootClass"
    :model-value="modelValue"
    :default-value="defaultValue"
    :min="min"
    :max="max"
    :step="step"
    :disabled="disabled"
    :readonly="readonly"
    :required="required"
    :name="name"
    :id="id"
    :format-options="formatOptions"
    :locale="locale"
    data-slot="number-field"
    v-bind="$attrs"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <div
      :class="groupClass"
      data-slot="number-field-group"
      :data-disabled="disabled || undefined"
    >
      <NumberFieldDecrement
        :slot="'decrement'"
        class="number-field__decrement-button"
        data-slot="number-field-decrement-button"
      >
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="number-field-decrement-button-icon" aria-hidden="true">
          <path d="M3.5 8h9" stroke-linecap="round" />
        </svg>
      </NumberFieldDecrement>
      <NumberFieldInput class="number-field__input" :placeholder="placeholder" data-slot="number-field-input" />
      <NumberFieldIncrement
        :slot="'increment'"
        class="number-field__increment-button"
        data-slot="number-field-increment-button"
      >
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="number-field-increment-button-icon" aria-hidden="true">
          <path d="M8 3.5v9M3.5 8h9" stroke-linecap="round" />
        </svg>
      </NumberFieldIncrement>
    </div>
  </NumberFieldRoot>
</template>
