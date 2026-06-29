<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  value?: number
    max?: number
    label?: string
    showValue?: boolean
    color?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
    size?: 'sm' | 'md' | 'lg'
    class?: string
}>(), { value: 0, max: 100, color: 'accent', size: 'md' })
const percentage = computed(() => Math.min(100, Math.max(0, (props.value! / props.max!) * 100)))
const barClass = computed(() => ['progress-bar', props.color !== 'accent' ? `progress-bar--${props.color}` : '', props.size !== 'md' ? `progress-bar--${props.size}` : '', props.class].filter(Boolean).join(' '))
</script>

<template>
  <div :class="barClass" role="progressbar" :aria-valuenow="value" :aria-valuemax="max" :aria-valuemin="0" :aria-label="label">
    <span v-if="label" data-slot="label">{{ label }}</span>
    <span v-if="showValue" class="progress-bar__output">{{ Math.round(percentage) }}%</span>
    <div class="progress-bar__track">
      <div class="progress-bar__fill" :style="{ width: `${percentage}%` }" />
    </div>
  </div>
</template>
