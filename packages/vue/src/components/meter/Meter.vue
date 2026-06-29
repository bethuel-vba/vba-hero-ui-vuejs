<script setup lang="ts">
import { computed } from 'vue'
import { meterVariants } from './meter.styles'

const props = withDefaults(defineProps<{
  value?: number
    minValue?: number
    maxValue?: number
    color?: 'accent' | 'success' | 'warning' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    label?: string
    /** Custom formatted value text for accessibility */
    valueText?: string
    /** Hide the percentage output text */
    hideOutput?: boolean
    class?: string
}>(), {
  value: 0,
  minValue: 0,
  maxValue: 100,
  color: 'accent',
  size: 'md',
})

const styles = computed(() => meterVariants({ color: props.color, size: props.size }))
const baseClass = computed(() => styles.value.base({ class: props.class }))

const percentage = computed(() => {
  const range = props.maxValue - props.minValue
  if (range <= 0) return 0
  const pct = ((props.value - props.minValue) / range) * 100
  return Math.min(100, Math.max(0, pct))
})

const valueText = computed(() => props.valueText ?? `${Math.round(percentage.value)}%`)
</script>

<template>
  <div
    :class="baseClass"
    data-slot="meter"
    role="meter"
    :aria-valuenow="value"
    :aria-valuemin="minValue"
    :aria-valuemax="maxValue"
    :aria-valuetext="valueText"
    :aria-label="label"
  >
    <slot :percentage="percentage" :value-text="valueText">
      <span v-if="label" data-slot="label">{{ label }}</span>
      <span v-if="!hideOutput" :class="styles.output()" data-slot="meter-output">{{ valueText }}</span>
      <div :class="styles.track()" data-slot="meter-track">
        <div
          :class="styles.fill()"
          data-slot="meter-fill"
          :style="{ width: `${percentage}%` }"
        />
      </div>
    </slot>
  </div>
</template>
