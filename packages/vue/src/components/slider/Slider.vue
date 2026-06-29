<script setup lang="ts">
import { SliderRoot, SliderTrack, SliderRange, SliderThumb } from 'reka-ui'
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  modelValue?: number[]
    defaultValue?: number[]
    min?: number
    max?: number
    step?: number
    minStepsBetweenThumbs?: number
    disabled?: boolean
    orientation?: 'horizontal' | 'vertical'
    inverted?: boolean
    name?: string
    label?: string
    /** Show the value output. */
    showOutput?: boolean
    class?: string
}>(), {
  min: 0,
  max: 100,
  step: 1,
  orientation: 'horizontal',
  disabled: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: number[] | undefined]
  valueCommit: [value: number[]]
}>()

const rootClass = computed(() => cn('slider', props.class))
</script>

<template>
  <SliderRoot
    :class="rootClass"
    :model-value="modelValue"
    :default-value="defaultValue"
    :min="min"
    :max="max"
    :step="step"
    :min-steps-between-thumbs="minStepsBetweenThumbs"
    :disabled="disabled"
    :orientation="orientation"
    :inverted="inverted"
    :name="name"
    data-slot="slider"
    v-bind="$attrs"
    @update:model-value="emit('update:modelValue', $event)"
    @value-commit="emit('valueCommit', $event)"
  >
    <span v-if="label" data-slot="label">{{ label }}</span>
    <output v-if="showOutput" class="slider__output">{{ (modelValue ?? defaultValue ?? []).join(' – ') }}</output>
    <SliderTrack class="slider__track" data-slot="slider-track">
      <SliderRange class="slider__fill" data-slot="slider-fill" />
      <SliderThumb
        v-for="(_, i) in (modelValue ?? defaultValue ?? [min])"
        :key="i"
        class="slider__thumb"
        data-slot="slider-thumb"
      />
    </SliderTrack>
    <slot />
  </SliderRoot>
</template>
