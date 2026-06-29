<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: string
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    fullWidth?: boolean
    variant?: 'primary' | 'secondary'
    name?: string
    id?: string
    class?: string
}>(), {
  disabled: false,
  readonly: false,
  fullWidth: false,
  variant: 'primary',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  clear: []
  submit: [value: string]
}>()

const rootClass = computed(() =>
  cn(
    'search-field',
    props.variant === 'secondary' ? 'search-field--secondary' : 'search-field--primary',
    props.fullWidth && 'search-field--full-width',
    props.class,
  ),
)
const groupClass = computed(() =>
  cn('search-field__group', props.fullWidth && 'search-field__group--full-width'),
)
const isEmpty = computed(() => !props.modelValue)

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
function clear() {
  emit('update:modelValue', '')
  emit('clear')
}
function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') emit('submit', props.modelValue ?? '')
}
</script>

<template>
  <div
    :class="rootClass"
    data-slot="search-field"
    role="search"
    :data-empty="isEmpty || undefined"
    :data-disabled="disabled || undefined"
  >
    <div :class="groupClass" data-slot="search-field-group">
      <svg
        class="search-field__search-icon"
        data-slot="search-field-search-icon"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <circle cx="7" cy="7" r="4.5" />
        <path d="m11 11 3 3" stroke-linecap="round" />
      </svg>
      <input
        type="search"
        class="search-field__input"
        data-slot="search-field-input"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :name="name"
        :id="id"
        v-bind="$attrs"
        @input="onInput"
        @keydown="onKeydown"
      />
      <button
        type="button"
        slot="clear"
        class="search-field__clear-button close-button close-button--default"
        data-slot="search-field-clear-button"
        aria-label="Clear search"
        @click="clear"
      >
        <svg
          data-slot="close-button-icon"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="m4 4 8 8M12 4l-8 8" stroke-linecap="round" />
        </svg>
      </button>
    </div>
  </div>
</template>
