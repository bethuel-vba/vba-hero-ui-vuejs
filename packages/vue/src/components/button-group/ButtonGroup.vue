<script setup lang="ts">
import { computed } from 'vue'
import { buttonGroupVariants } from './button-group.styles'

const props = withDefaults(defineProps<{
  orientation?: 'horizontal' | 'vertical'
    fullWidth?: boolean
    isDisabled?: boolean
    class?: string
}>(), { orientation: 'horizontal' })

const classes = computed(() =>
  buttonGroupVariants({ orientation: props.orientation, fullWidth: props.fullWidth, class: props.class }),
)
</script>

<template>
  <div
    role="group"
    data-slot="button-group"
    :class="classes"
    :aria-disabled="isDisabled || undefined"
    :data-orientation="orientation"
  >
    <slot />
  </div>
</template>
