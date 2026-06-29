<script setup lang="ts">
import { SelectRoot, SelectTrigger, SelectValue, SelectPortal, SelectContent, SelectViewport, SelectItem, SelectItemText, SelectItemIndicator } from 'reka-ui'

interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  modelValue?: string
    defaultValue?: string
    options?: SelectOption[]
    placeholder?: string
    disabled?: boolean
    size?: 'sm' | 'md' | 'lg'
    variant?: 'primary' | 'secondary'
    fullWidth?: boolean
    class?: string
}>(), {
  size: 'md',
  variant: 'primary',
  placeholder: 'Select an option',
  disabled: false,
  fullWidth: false,
  options: () => [],
})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>

<template>
  <SelectRoot
    :model-value="modelValue"
    :default-value="defaultValue"
    :disabled="disabled"
    @update:model-value="emit('update:modelValue', $event as string)"
  >
    <div
      :class="[
        'select',
        variant !== 'primary' ? `select--${variant}` : '',
        fullWidth ? 'select--full-width' : '',
        props.class,
      ]"
      data-slot="select"
    >
      <SelectTrigger
        :class="['select__trigger', fullWidth ? 'select__trigger--full-width' : '']"
        data-slot="select-trigger"
        v-bind="$attrs"
      >
        <SelectValue class="select__value" data-slot="select-value" :placeholder="placeholder" />
        <svg
          class="select__indicator"
          data-slot="select-default-indicator"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path fill-rule="evenodd" d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
        </svg>
      </SelectTrigger>
    </div>
    <SelectPortal>
      <SelectContent class="select__popover" data-slot="select-popover" position="popper" :side-offset="4">
        <SelectViewport data-slot="list-box">
          <slot>
            <SelectItem
              v-for="option in options"
              :key="option.value"
              :value="option.value"
              :disabled="option.disabled"
              class="list-box-item list-box-item--default"
              data-slot="list-box-item"
            >
              <SelectItemText>{{ option.label }}</SelectItemText>
              <SelectItemIndicator class="list-box-item__indicator" data-slot="list-box-item-indicator">
                <svg data-slot="list-box-item-indicator--checkmark" viewBox="0 0 16 16" fill="currentColor" class="size-4"><path fill-rule="evenodd" d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" clip-rule="evenodd" /></svg>
              </SelectItemIndicator>
            </SelectItem>
          </slot>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
