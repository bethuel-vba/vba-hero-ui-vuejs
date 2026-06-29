<script setup lang="ts">
import { AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent } from 'reka-ui'
import { cn } from '@heroui-vue/core'

const props = withDefaults(defineProps<{
  value: string
    disabled?: boolean
    class?: string
}>(), {})
</script>

<template>
  <AccordionItem
    data-slot="disclosure"
    :class="cn('disclosure', props.class)"
    :value="value"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <AccordionHeader class="accordion__heading" as="div">
      <AccordionTrigger data-slot="disclosure-trigger" class="disclosure__trigger">
        <slot name="trigger" />
        <slot name="indicator">
          <svg
            data-slot="disclosure-indicator"
            class="disclosure__indicator"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </slot>
      </AccordionTrigger>
    </AccordionHeader>
    <AccordionContent data-slot="disclosure-content" class="disclosure__content">
      <div class="disclosure__body">
        <slot />
      </div>
    </AccordionContent>
  </AccordionItem>
</template>
