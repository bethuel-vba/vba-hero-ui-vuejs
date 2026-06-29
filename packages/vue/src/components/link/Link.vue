<script setup lang="ts">
const props = withDefaults(defineProps<{
  href?: string
    target?: string
    rel?: string
    disabled?: boolean
    external?: boolean
    class?: string
}>(), { disabled: false, external: false })
const resolvedRel = props.external ? 'noopener noreferrer' : props.rel
</script>

<template>
  <a
    :class="['link', props.class]"
    :href="disabled ? undefined : href"
    :target="external ? '_blank' : target"
    :rel="resolvedRel"
    :aria-disabled="disabled || undefined"
    v-bind="$attrs"
  >
    <slot />
  </a>
</template>
