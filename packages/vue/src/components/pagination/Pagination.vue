<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  modelValue?: number
    total: number
    perPage?: number
    siblings?: number
    boundaries?: number
    size?: 'sm' | 'md' | 'lg'
    class?: string
}>(), {
  modelValue: 1,
  perPage: 10,
  siblings: 1,
  boundaries: 1,
  size: 'md',
})
const emit = defineEmits<{ 'update:modelValue': [page: number] }>()

const totalPages = computed(() => Math.ceil(props.total / props.perPage!))

const rootClass = computed(() =>
  ['pagination', props.size !== 'md' ? `pagination--${props.size}` : '', props.class]
    .filter(Boolean)
    .join(' '),
)

function getPages() {
  const pages: (number | '...')[] = []
  const { modelValue: current, siblings } = props
  const left = Math.max(2, current! - siblings!)
  const right = Math.min(totalPages.value - 1, current! + siblings!)

  pages.push(1)
  if (left > 2) pages.push('...')
  for (let i = left; i <= right; i++) pages.push(i)
  if (right < totalPages.value - 1) pages.push('...')
  if (totalPages.value > 1) pages.push(totalPages.value)
  return pages
}

function go(page: number) {
  const clamped = Math.min(totalPages.value, Math.max(1, page))
  if (clamped !== props.modelValue) emit('update:modelValue', clamped)
}
</script>

<template>
  <nav
    :class="rootClass"
    role="navigation"
    aria-label="pagination"
    data-slot="pagination"
    v-bind="$attrs"
  >
    <ul class="pagination__content" data-slot="pagination-content">
      <li class="pagination__item" data-slot="pagination-item">
        <button
          type="button"
          class="pagination__link pagination__link--nav"
          data-slot="pagination-previous"
          :disabled="modelValue === 1"
          aria-label="Previous page"
          @click="go(modelValue! - 1)"
        >‹</button>
      </li>

      <template v-for="(page, i) in getPages()" :key="`${page}-${i}`">
        <li v-if="page === '...'" class="pagination__item" data-slot="pagination-item">
          <span class="pagination__ellipsis" data-slot="pagination-ellipsis" aria-hidden="true">…</span>
        </li>
        <li v-else class="pagination__item" data-slot="pagination-item">
          <button
            type="button"
            class="pagination__link"
            data-slot="pagination-link"
            :data-active="page === modelValue ? 'true' : undefined"
            :aria-current="page === modelValue ? 'page' : undefined"
            @click="go(page as number)"
          >{{ page }}</button>
        </li>
      </template>

      <li class="pagination__item" data-slot="pagination-item">
        <button
          type="button"
          class="pagination__link pagination__link--nav"
          data-slot="pagination-next"
          :disabled="modelValue === totalPages"
          aria-label="Next page"
          @click="go(modelValue! + 1)"
        >›</button>
      </li>
    </ul>
  </nav>
</template>
