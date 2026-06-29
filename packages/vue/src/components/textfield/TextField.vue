<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'
import { textfieldVariants } from './textfield.styles'

const props = withDefaults(defineProps<{
  fullWidth?: boolean
    invalid?: boolean
    disabled?: boolean
    class?: string
}>(), {
  fullWidth: false,
  invalid: false,
  disabled: false,
})

const rootClass = computed(() => cn(textfieldVariants({ fullWidth: props.fullWidth }), props.class))
</script>

<template>
  <div
    :class="rootClass"
    data-slot="textfield"
    :data-invalid="invalid || undefined"
    :data-disabled="disabled || undefined"
    v-bind="$attrs"
  >
    <slot />
  </div>
</template>
