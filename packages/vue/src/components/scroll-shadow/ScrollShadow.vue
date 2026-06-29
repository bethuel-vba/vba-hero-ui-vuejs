<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { cn } from '@heroui-vue/core'

type ScrollShadowVisibility = 'auto' | 'both' | 'top' | 'bottom' | 'left' | 'right' | 'none'
type ScrollShadowOrientation = 'vertical' | 'horizontal'
type ScrollShadowVariant = 'fade'

const props = withDefaults(defineProps<{
  orientation?: ScrollShadowOrientation
    variant?: ScrollShadowVariant
    size?: number
    offset?: number
    visibility?: ScrollShadowVisibility
    hideScrollBar?: boolean
    isEnabled?: boolean
    class?: string
}>(), {
  orientation: 'vertical',
  variant: 'fade',
  size: 40,
  offset: 0,
  visibility: 'auto',
  hideScrollBar: false,
  isEnabled: true,
})

const emit = defineEmits<{
  visibilityChange: [visibility: ScrollShadowVisibility]
}>()

const el = ref<HTMLElement | null>(null)
const hasScrollBefore = ref(false)
const hasScrollAfter = ref(false)

let resizeObserver: ResizeObserver | null = null
let rafId: number | null = null

const checkOverflow = () => {
  const node = el.value

  if (!node) return

  const isVertical = props.orientation === 'vertical'
  const scrollStart = isVertical ? node.scrollTop : node.scrollLeft
  const scrollSize = isVertical ? node.scrollHeight : node.scrollWidth
  const clientSize = isVertical ? node.clientHeight : node.clientWidth

  const before = scrollStart > props.offset
  const after = scrollStart + clientSize + props.offset < scrollSize

  if (before === hasScrollBefore.value && after === hasScrollAfter.value) return

  if (rafId !== null) cancelAnimationFrame(rafId)

  rafId = requestAnimationFrame(() => {
    rafId = null
    hasScrollBefore.value = before
    hasScrollAfter.value = after

    if (before && after) emit('visibilityChange', 'both')
    else if (before) emit('visibilityChange', props.orientation === 'vertical' ? 'top' : 'left')
    else if (after) emit('visibilityChange', props.orientation === 'vertical' ? 'bottom' : 'right')
    else emit('visibilityChange', 'none')
  })
}

const teardown = () => {
  if (el.value) el.value.removeEventListener('scroll', checkOverflow)
  resizeObserver?.disconnect()
  resizeObserver = null
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

const setup = () => {
  teardown()
  const node = el.value

  if (!node || !props.isEnabled || props.visibility !== 'auto') return

  checkOverflow()
  node.addEventListener('scroll', checkOverflow, { passive: true })
  resizeObserver = new ResizeObserver(checkOverflow)
  resizeObserver.observe(node)
}

onMounted(setup)
onBeforeUnmount(teardown)
watch(() => [props.visibility, props.orientation, props.isEnabled], setup)

const shadow = computed<ScrollShadowVisibility>(() => {
  // Controlled mode
  if (props.visibility !== 'auto') return props.visibility

  if (hasScrollBefore.value && hasScrollAfter.value) return 'both'
  if (hasScrollBefore.value) return props.orientation === 'vertical' ? 'top' : 'left'
  if (hasScrollAfter.value) return props.orientation === 'vertical' ? 'bottom' : 'right'
  return 'none'
})

const isVertical = computed(() => props.orientation === 'vertical')

// Data attributes that drive the CSS mask (matches React/CSS contract).
const dataAttrs = computed(() => {
  const attrs: Record<string, string> = {}
  const s = shadow.value

  if (s === 'both') {
    attrs[isVertical.value ? 'data-top-bottom-scroll' : 'data-left-right-scroll'] = 'true'
  } else if (s === 'top') {
    attrs['data-top-scroll'] = 'true'
  } else if (s === 'bottom') {
    attrs['data-bottom-scroll'] = 'true'
  } else if (s === 'left') {
    attrs['data-left-scroll'] = 'true'
  } else if (s === 'right') {
    attrs['data-right-scroll'] = 'true'
  }

  return attrs
})

const classes = computed(() =>
  cn(
    'scroll-shadow',
    props.variant === 'fade' && 'scroll-shadow--fade',
    isVertical.value ? 'scroll-shadow--vertical' : 'scroll-shadow--horizontal',
    props.hideScrollBar && 'scroll-shadow--hide-scrollbar',
    props.class,
  ),
)

const style = computed(() => ({ '--scroll-shadow-size': `${props.size}px` }))
</script>

<template>
  <div
    ref="el"
    :class="classes"
    :style="style"
    :data-orientation="orientation"
    :data-scroll-shadow-size="size"
    data-slot="scroll-shadow"
    v-bind="dataAttrs"
  >
    <slot />
  </div>
</template>
