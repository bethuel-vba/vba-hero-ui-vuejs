<script setup lang="ts">
import { computed } from 'vue'
import { ComboboxRoot, type AcceptableValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: AcceptableValue | AcceptableValue[]
    defaultValue?: AcceptableValue | AcceptableValue[]
    open?: boolean
    defaultOpen?: boolean
    multiple?: boolean
    disabled?: boolean
    fullWidth?: boolean
    variant?: 'primary' | 'secondary'
    ignoreFilter?: boolean
    class?: string
}>(), { variant: 'primary', fullWidth: false })
const emit = defineEmits<{
  'update:modelValue': [value: AcceptableValue | AcceptableValue[]]
  'update:open': [value: boolean]
}>()

const rootClass = computed(() => cn('combo-box', props.fullWidth && 'combo-box--full-width', props.class))
</script>

<template>
  <ComboboxRoot
    data-slot="combo-box"
    :class="rootClass"
    :model-value="modelValue"
    :default-value="defaultValue"
    :multiple="multiple"
    :disabled="disabled"
    :ignore-filter="ignoreFilter"
    @update:model-value="emit('update:modelValue', $event)"
    @update:open="emit('update:open', $event)"
  >
    <slot />
  </ComboboxRoot>
</template>
