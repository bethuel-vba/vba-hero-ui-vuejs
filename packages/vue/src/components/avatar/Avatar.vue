<script setup lang="ts">
import { ref, computed } from 'vue'
import { avatarVariants } from './avatar.styles'

const props = withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
    variant?: 'default' | 'soft'
    color?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
    src?: string
    alt?: string
    fallback?: string
    class?: string
}>(), {
  size: 'md',
  variant: 'default',
  color: 'default',
})

const imgError = ref(false)
const fallbackColorClass = computed(() => `avatar__fallback avatar__fallback--${props.color}`)
const rootClass = computed(() => avatarVariants({ size: props.size, variant: props.variant, class: props.class }))
</script>

<template>
  <span :class="rootClass">
    <img
      v-if="src && !imgError"
      :src="src"
      :alt="alt ?? fallback ?? ''"
      class="avatar__image"
      @error="imgError = true"
    />
    <span v-else :class="fallbackColorClass" data-slot="avatar-fallback">
      <slot>{{ fallback?.slice(0, 2)?.toUpperCase() }}</slot>
    </span>
  </span>
</template>
