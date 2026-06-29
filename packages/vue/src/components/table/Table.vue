<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary'
    /** Wrap the table in a horizontally-scrollable container. */
    scrollable?: boolean
    class?: string
}>(), { variant: 'primary', scrollable: true })

const rootClass = computed(() =>
  cn('table-root', props.variant === 'secondary' ? 'table-root--secondary' : 'table-root--primary', props.class),
)
</script>

<template>
  <div :class="rootClass" data-slot="table">
    <div v-if="scrollable" class="table__scroll-container" data-slot="table-scroll-container">
      <table class="table__content" data-slot="table-content" v-bind="$attrs">
        <slot />
      </table>
    </div>
    <table v-else class="table__content" data-slot="table-content" v-bind="$attrs">
      <slot />
    </table>
  </div>
</template>
