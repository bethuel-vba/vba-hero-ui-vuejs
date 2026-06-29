<script lang="ts">
export const meta = { title: 'Color Slider', category: 'Color' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorSlider } from 'vba-heroui-vue'
import { parseColor } from 'reka-ui'

const color = ref<any>(parseColor('hsl(220, 90%, 56%)'))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Hue</h3>
      <ColorSlider v-model="color" channel="hue">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
        <ColorSlider.Output />
      </ColorSlider>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Lightness (vertical)</h3>
      <ColorSlider v-model="color" channel="lightness" orientation="vertical">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Value: {{ color?.toString('hsl') }}</h3>
    </section>
  </div>
</template>
