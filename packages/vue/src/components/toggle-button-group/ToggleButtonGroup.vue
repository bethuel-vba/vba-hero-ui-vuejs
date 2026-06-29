<script setup lang="ts">
import { computed } from 'vue'
import { ToggleGroupRoot } from 'reka-ui'
import { toggleButtonGroupVariants } from './toggle-button-group.styles'

const props = withDefaults(defineProps<{
  /** Selection mode for the group */
    type?: 'single' | 'multiple'
    modelValue?: string | string[]
    defaultValue?: string | string[]
    orientation?: 'horizontal' | 'vertical'
    fullWidth?: boolean
    /** Whether buttons are visually separated (detached) instead of connected */
    isDetached?: boolean
    isDisabled?: boolean
    class?: string
}>(), {
  type: 'single',
  orientation: 'horizontal',
  isDetached: false,
})

const emit = defineEmits<{ 'update:modelValue': [value: string | string[]] }>()

const classes = computed(() =>
  toggleButtonGroupVariants({
    orientation: props.orientation,
    fullWidth: props.fullWidth,
    isDetached: props.isDetached,
    class: props.class,
  }),
)
</script>

<template>
  <ToggleGroupRoot
    :class="classes"
    data-slot="toggle-button-group"
    :type="(type as any)"
    :model-value="(modelValue as any)"
    :default-value="(defaultValue as any)"
    :orientation="orientation"
    :disabled="isDisabled"
    :data-orientation="orientation"
    @update:model-value="emit('update:modelValue', $event as string | string[])"
  >
    <slot />
  </ToggleGroupRoot>
</template>
