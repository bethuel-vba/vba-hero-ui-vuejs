<script lang="ts">
export const meta = { title: 'Color Area', category: 'Color' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorArea } from 'vba-heroui-vue'
import { parseColor } from 'reka-ui'

const color = ref<any>(parseColor('hsb(219, 58%, 93%)'))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Saturation / Brightness</h3>
      <ColorArea v-model="color" x-channel="saturation" y-channel="brightness">
        <ColorArea.Thumb />
      </ColorArea>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With dots</h3>
      <ColorArea v-model="color" x-channel="saturation" y-channel="brightness" :show-dots="true">
        <ColorArea.Thumb />
      </ColorArea>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Value: {{ color?.toString('hsb') }}</h3>
    </section>
  </div>
</template>
