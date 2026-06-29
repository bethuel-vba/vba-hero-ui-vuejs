<script lang="ts">
export const meta = { title: 'Color Swatch Picker', category: 'Color' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorSwatchPicker } from 'vba-heroui-vue'

const colors = ['#ef4444', '#22c55e', '#3b82f6', '#eab308', '#a855f7', '#ec4899']
const selected = ref('#3b82f6')
const multi = ref<string[]>(['#22c55e'])
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single selection</h3>
      <ColorSwatchPicker v-model="selected">
        <ColorSwatchPicker.Item v-for="c in colors" :key="c" :value="c">
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      </ColorSwatchPicker>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Multiple (square, stack)</h3>
      <ColorSwatchPicker v-model="multi" multiple layout="stack" variant="square">
        <ColorSwatchPicker.Item v-for="c in colors" :key="c" :value="c">
          <ColorSwatchPicker.Swatch />
          <ColorSwatchPicker.Indicator />
        </ColorSwatchPicker.Item>
      </ColorSwatchPicker>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Selected: {{ selected }} · Multi: {{ multi.join(', ') }}</h3>
    </section>
  </div>
</template>
