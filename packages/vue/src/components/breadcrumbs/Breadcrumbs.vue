<script setup lang="ts">
interface BreadcrumbItem {
  label: string
  href?: string
  current?: boolean
}

const props = withDefaults(defineProps<{
  items?: BreadcrumbItem[]
    separator?: string
    class?: string
}>(), { separator: '/', items: () => [] })
</script>

<template>
  <nav :class="['breadcrumbs', props.class]" aria-label="Breadcrumb" v-bind="$attrs">
    <slot>
      <ol class="contents">
        <li v-for="(item, i) in items" :key="i" class="breadcrumbs__item">
          <a
            v-if="item.href && !item.current"
            :href="item.href"
            class="breadcrumbs__link"
          >{{ item.label }}</a>
          <span
            v-else
            class="breadcrumbs__link"
            :data-current="item.current ? 'true' : undefined"
            :aria-current="item.current ? 'page' : undefined"
          >{{ item.label }}</span>
          <span v-if="i < items.length - 1" class="breadcrumbs__separator" aria-hidden="true">{{ separator }}</span>
        </li>
      </ol>
    </slot>
  </nav>
</template>
