<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  value?: number
    max?: number
    size?: 'sm' | 'md' | 'lg'
    color?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
    showValue?: boolean
    label?: string
    class?: string
}>(), { value: 0, max: 100, size: 'md', color: 'accent' })

const CENTER = 18
const STROKE_WIDTH = 4
const RADIUS = CENTER - STROKE_WIDTH / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const percentage = computed(() => Math.min(100, Math.max(0, (props.value! / props.max!) * 100)))
const strokeDashoffset = computed(() => CIRCUMFERENCE - (percentage.value / 100) * CIRCUMFERENCE)
const rootClass = computed(() =>
  ['progress-circle', props.size !== 'md' ? `progress-circle--${props.size}` : '', props.color !== 'accent' ? `progress-circle--${props.color}` : '', props.class]
    .filter(Boolean)
    .join(' '),
)
</script>

<template>
  <div :class="rootClass" role="progressbar" :aria-valuenow="value" :aria-valuemax="max" :aria-valuemin="0" :aria-label="label">
    <svg class="progress-circle__track" :viewBox="`0 0 ${CENTER * 2} ${CENTER * 2}`" fill="none">
      <circle class="progress-circle__track-circle" :cx="CENTER" :cy="CENTER" :r="RADIUS" :stroke-width="STROKE_WIDTH" />
      <circle
        class="progress-circle__fill-circle"
        :cx="CENTER"
        :cy="CENTER"
        :r="RADIUS"
        :stroke-width="STROKE_WIDTH"
        :stroke-dasharray="CIRCUMFERENCE"
        :stroke-dashoffset="strokeDashoffset"
        stroke-linecap="round"
        :transform="`rotate(-90 ${CENTER} ${CENTER})`"
      />
    </svg>
    <span v-if="showValue" class="progress-circle__label">{{ Math.round(percentage) }}%</span>
  </div>
</template>
