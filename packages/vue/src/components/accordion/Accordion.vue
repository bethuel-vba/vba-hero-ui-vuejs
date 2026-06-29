<script setup lang="ts">
import { AccordionRoot } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  type?: 'single' | 'multiple'
    collapsible?: boolean
    variant?: 'default' | 'surface'
    modelValue?: string | string[]
    defaultValue?: string | string[]
    class?: string
}>(), { type: 'single', collapsible: true, variant: 'default' })
const emit = defineEmits<{ 'update:modelValue': [value: string | string[]] }>()

const accordionClass = computed(() =>
  cn('accordion', props.variant === 'surface' ? 'accordion--surface' : '', props.class),
)

// CRITICAL reka gotcha: never bind modelValue/defaultValue to undefined.
// Build a props object that only includes the keys actually provided.
const rootProps = computed(() => {
  const p: Record<string, unknown> = { type: props.type, collapsible: props.collapsible }
  if (props.modelValue !== undefined) p.modelValue = props.modelValue
  if (props.defaultValue !== undefined) p.defaultValue = props.defaultValue
  return p
})
</script>

<template>
  <AccordionRoot
    :class="accordionClass"
    data-slot="accordion"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:model-value="emit('update:modelValue', $event as string | string[])"
  >
    <slot />
  </AccordionRoot>
</template>
