<script setup lang="ts">
import { computed } from 'vue'
import { ListboxRoot, type AcceptableValue } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: AcceptableValue | AcceptableValue[]
    defaultValue?: AcceptableValue | AcceptableValue[]
    multiple?: boolean
    selectionMode?: 'single' | 'multiple'
    disabled?: boolean
    highlightOnHover?: boolean
    orientation?: 'horizontal' | 'vertical'
    class?: string
}>(), {
  multiple: false,
  highlightOnHover: true,
  orientation: 'vertical',
})

const emit = defineEmits<{ 'update:modelValue': [value: AcceptableValue | AcceptableValue[]] }>()

const isMultiple = computed(() => props.multiple || props.selectionMode === 'multiple')

/**
 * CRITICAL reka gotcha: never bind modelValue/defaultValue to undefined or the Root
 * flips into a broken "controlled with undefined" mode. Omit undefined keys.
 */
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  if (props.modelValue !== undefined) p.modelValue = props.modelValue
  if (props.defaultValue !== undefined) p.defaultValue = props.defaultValue
  if (props.disabled !== undefined) p.disabled = props.disabled
  return p
})
</script>

<template>
  <ListboxRoot
    data-slot="list-box"
    :class="cn('list-box', props.class)"
    :multiple="isMultiple"
    :highlight-on-hover="highlightOnHover"
    :orientation="orientation"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <slot />
  </ListboxRoot>
</template>
