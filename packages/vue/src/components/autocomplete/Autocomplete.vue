<script setup lang="ts">
import { computed } from 'vue'
import { AutocompleteRoot } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: string
    defaultValue?: string
    open?: boolean
    defaultOpen?: boolean
    disabled?: boolean
    variant?: 'primary' | 'secondary'
    fullWidth?: boolean
    ignoreFilter?: boolean
    class?: string
}>(), { variant: 'primary', fullWidth: false })
const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:open': [value: boolean]
}>()

const rootClass = computed(() =>
  cn('autocomplete', `autocomplete--${props.variant}`, props.fullWidth && 'autocomplete--full-width', props.class),
)
</script>

<template>
  <AutocompleteRoot
    data-slot="autocomplete"
    :class="rootClass"
    :model-value="modelValue"
    :default-value="defaultValue"
    :disabled="disabled"
    :ignore-filter="ignoreFilter"
    @update:model-value="emit('update:modelValue', $event)"
    @update:open="emit('update:open', $event)"
  >
    <slot />
  </AutocompleteRoot>
</template>
