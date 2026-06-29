<script setup lang="ts">
import { AccordionRoot } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  allowsMultipleExpanded?: boolean
    modelValue?: string | string[]
    defaultValue?: string | string[]
    collapsible?: boolean
    disabled?: boolean
    class?: string
}>(), {
  allowsMultipleExpanded: false,
  collapsible: true,
})

const emit = defineEmits<{ 'update:modelValue': [value: string | string[] | undefined] }>()

// CRITICAL reka gotcha: never bind modelValue/defaultValue to undefined.
const rootProps = computed(() => {
  const p: Record<string, unknown> = {
    type: props.allowsMultipleExpanded ? 'multiple' : 'single',
    collapsible: props.collapsible,
  }
  if (props.disabled !== undefined) p.disabled = props.disabled
  if (props.modelValue !== undefined) p.modelValue = props.modelValue
  if (props.defaultValue !== undefined) p.defaultValue = props.defaultValue
  return p
})
</script>

<template>
  <AccordionRoot
    data-slot="disclosure-group"
    :class="cn('disclosure-group', props.class)"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <slot />
  </AccordionRoot>
</template>
