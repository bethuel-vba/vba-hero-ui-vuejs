<script lang="ts">
export const meta = { title: 'Slider', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Slider } from 'vba-heroui-vue'
const volume = ref([40])
const range = ref([20, 80])
const stepped = ref([50])
const vertical = ref([60])
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <Slider v-model="volume" class="max-w-sm" label="Volume" show-output />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Range (two thumbs)</h3>
      <Slider v-model="range" class="max-w-sm" label="Price range" show-output />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Stepped</h3>
      <Slider v-model="stepped" class="max-w-sm" :step="10" label="Brightness" show-output />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <div class="h-48">
        <Slider v-model="vertical" orientation="vertical" label="Level" show-output />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <Slider :default-value="[30]" class="max-w-sm" disabled label="Locked" />
    </section>
  </div>
</template>
