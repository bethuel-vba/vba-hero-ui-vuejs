<script setup lang="ts">
import { computed } from 'vue'

type Orientation = 'horizontal' | 'vertical'
type Variant = 'default' | 'secondary' | 'tertiary'

const orientationClass: Record<Orientation, string> = {
  horizontal: 'separator--horizontal',
  vertical: 'separator--vertical',
}

const variantClass: Record<Variant, string> = {
  default: 'separator--default',
  secondary: 'separator--secondary',
  tertiary: 'separator--tertiary',
}

const props = withDefaults(defineProps<{
  orientation?: Orientation
    variant?: Variant
    decorative?: boolean
    class?: string
}>(), {
  orientation: 'horizontal',
  variant: 'default',
  decorative: true,
})

const classes = computed(() =>
  ['separator', orientationClass[props.orientation!], variantClass[props.variant!], props.class]
    .filter(Boolean)
    .join(' '),
)
</script>

<template>
  <div
    :class="classes"
    data-slot="separator"
    :role="decorative ? 'none' : 'separator'"
    :aria-orientation="decorative ? undefined : orientation"
    :data-orientation="orientation"
  />
</template>
