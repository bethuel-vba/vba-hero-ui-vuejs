<script setup lang="ts">
defineOptions({ inheritAttrs: false })
</script>

<template>
  <span class="badge-anchor" data-slot="badge-anchor" v-bind="$attrs">
    <slot />
  </span>
</template>
