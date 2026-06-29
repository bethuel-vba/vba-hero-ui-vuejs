<script setup lang="ts">
import { computed } from 'vue'
import { Label as LabelPrimitive } from 'reka-ui'
import { labelVariants } from './label.styles'

const props = defineProps<{
  isRequired?: boolean
    isDisabled?: boolean
    isInvalid?: boolean
    for?: string
    class?: string
}>()

const classes = computed(() =>
  labelVariants({
    isRequired: props.isRequired,
    isDisabled: props.isDisabled,
    isInvalid: props.isInvalid,
    class: props.class,
  }),
)
</script>

<template>
  <LabelPrimitive :class="classes" :for="props.for" data-slot="label">
    <slot />
  </LabelPrimitive>
</template>
