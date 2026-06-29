<script setup lang="ts">
import { CheckboxRoot, CheckboxIndicator } from 'reka-ui'
import { computed, useSlots } from 'vue'

const props = withDefaults(defineProps<{
  modelValue?: boolean | 'indeterminate'
    defaultChecked?: boolean
    disabled?: boolean
    required?: boolean
    id?: string
    name?: string
    value?: string
    color?: 'accent' | 'success' | 'warning' | 'danger'
    variant?: 'primary' | 'secondary'
    class?: string
}>(), { color: 'accent', variant: 'primary', disabled: false })
const emit = defineEmits<{ 'update:modelValue': [value: boolean | 'indeterminate'] }>()
const slots = useSlots()

const rootClass = computed(() =>
  [
    'checkbox',
    props.variant !== 'primary' ? `checkbox--${props.variant}` : '',
    props.color !== 'accent' ? `checkbox--${props.color}` : '',
    props.class,
  ]
    .filter(Boolean)
    .join(' '),
)

const isIndeterminate = computed(() => props.modelValue === 'indeterminate')
const isChecked = computed(() => props.modelValue === true)
const hasContent = computed(() => !!slots.default || !!slots.label || !!slots.description)
</script>

<template>
  <CheckboxRoot
    :class="rootClass"
    data-slot="checkbox"
    :checked="modelValue"
    :default-checked="defaultChecked"
    :disabled="disabled"
    :required="required"
    :id="id"
    :name="name"
    :value="value"
    :data-indeterminate="isIndeterminate ? 'true' : undefined"
    v-bind="$attrs"
    @update:checked="emit('update:modelValue', $event)"
  >
    <span class="checkbox__control" data-slot="checkbox-control">
      <CheckboxIndicator class="checkbox__indicator" data-slot="checkbox-indicator" force-mount>
        <svg
          v-if="isIndeterminate"
          aria-hidden="true"
          data-slot="checkbox-default-indicator--indeterminate"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-width="3"
          viewBox="0 0 24 24"
        >
          <line x1="21" x2="3" y1="12" y2="12" />
        </svg>
        <svg
          v-else
          aria-hidden="true"
          data-slot="checkbox-default-indicator--checkmark"
          fill="none"
          stroke="currentColor"
          :stroke-dasharray="22"
          :stroke-dashoffset="isChecked ? 44 : 66"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          viewBox="0 0 17 18"
        >
          <polyline points="1 9 7 14 15 4" />
        </svg>
      </CheckboxIndicator>
    </span>
    <span v-if="hasContent" class="checkbox__content" data-slot="checkbox-content">
      <slot>
        <span v-if="slots.label" data-slot="label"><slot name="label" /></span>
        <span v-if="slots.description" data-slot="description"><slot name="description" /></span>
      </slot>
    </span>
  </CheckboxRoot>
</template>
