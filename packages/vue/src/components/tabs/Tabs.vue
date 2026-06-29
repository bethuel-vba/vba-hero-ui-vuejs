<script setup lang="ts">
import { TabsRoot } from 'reka-ui'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  modelValue?: string
    defaultValue?: string
    size?: 'sm' | 'md' | 'lg'
    variant?: 'primary' | 'secondary'
    orientation?: 'horizontal' | 'vertical'
    class?: string
}>(), {
  size: 'md',
  variant: 'primary',
  orientation: 'horizontal',
})
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
const tabsClass = computed(() =>
  [
    'tabs',
    props.size !== 'md' ? `tabs--${props.size}` : '',
    props.variant !== 'primary' ? `tabs--${props.variant}` : '',
    props.class,
  ]
    .filter(Boolean)
    .join(' '),
)

// reka gotcha: never bind modelValue/defaultValue to undefined.
const rootProps = computed(() => {
  const p: Record<string, unknown> = { orientation: props.orientation }
  if (props.modelValue !== undefined) p.modelValue = props.modelValue
  if (props.defaultValue !== undefined) p.defaultValue = props.defaultValue
  return p
})
</script>

<template>
  <TabsRoot
    :class="tabsClass"
    data-slot="tabs"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:model-value="emit('update:modelValue', $event as string)"
  >
    <slot />
  </TabsRoot>
</template>
