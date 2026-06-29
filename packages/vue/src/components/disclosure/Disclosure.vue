<script setup lang="ts">
import { CollapsibleRoot } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  open?: boolean
    defaultOpen?: boolean
    disabled?: boolean
    unmountOnHide?: boolean
    class?: string
}>(), {})
const emit = defineEmits<{ 'update:open': [value: boolean] }>()

// CRITICAL reka gotcha: never bind `open`/`defaultOpen` to undefined or the
// disclosure silently never opens. Only include keys that were actually passed.
const rootProps = computed(() => {
  const p: Record<string, unknown> = {}
  if (props.open !== undefined) p.open = props.open
  if (props.defaultOpen !== undefined) p.defaultOpen = props.defaultOpen
  if (props.disabled !== undefined) p.disabled = props.disabled
  if (props.unmountOnHide !== undefined) p.unmountOnHide = props.unmountOnHide
  return p
})
</script>

<template>
  <CollapsibleRoot
    data-slot="disclosure"
    :class="cn('disclosure', props.class)"
    v-bind="{ ...rootProps, ...$attrs }"
    @update:open="emit('update:open', $event)"
  >
    <slot />
  </CollapsibleRoot>
</template>
