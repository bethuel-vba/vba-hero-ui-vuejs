<script setup lang="ts">
import { computed, provide } from 'vue'
import { colorInputGroupVariants } from './color-input-group.styles'
import { COLOR_INPUT_GROUP_SLOTS } from './context'

defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary'
    fullWidth?: boolean
    class?: string
}>(), { variant: 'primary' })

const slots = computed(() => colorInputGroupVariants({ variant: props.variant, fullWidth: props.fullWidth }))
provide(COLOR_INPUT_GROUP_SLOTS, slots)

const baseClass = computed(() => slots.value.base({ class: props.class }))
</script>

<template>
  <div :class="baseClass" data-slot="color-input-group" role="group" v-bind="$attrs">
    <slot />
  </div>
</template>
