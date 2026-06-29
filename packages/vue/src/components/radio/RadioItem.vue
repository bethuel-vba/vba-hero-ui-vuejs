<script setup lang="ts">
import { RadioGroupItem, RadioGroupIndicator } from 'reka-ui'
import { useSlots } from 'vue'

const props = withDefaults(defineProps<{
  value: string
    disabled?: boolean
    class?: string
}>(), { disabled: false })
const slots = useSlots()
</script>

<template>
  <RadioGroupItem :class="['radio', props.class]" :value="value" :disabled="disabled" data-slot="radio" v-bind="$attrs">
    <span class="radio__control" data-slot="radio-control">
      <RadioGroupIndicator class="radio__indicator" data-slot="radio-indicator" />
    </span>
    <span v-if="slots.default || slots.label || slots.description" class="radio__content" data-slot="radio-content">
      <slot>
        <span v-if="slots.label" data-slot="label"><slot name="label" /></span>
        <span v-if="slots.description" data-slot="description"><slot name="description" /></span>
      </slot>
    </span>
  </RadioGroupItem>
</template>
