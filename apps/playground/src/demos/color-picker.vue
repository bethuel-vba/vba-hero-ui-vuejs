<script lang="ts">
export const meta = { title: 'Color Picker', category: 'Color' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorPicker, ColorSwatch, ColorArea, ColorSlider, ColorField } from 'vba-heroui-vue'
import { parseColor } from 'reka-ui'

const color = ref<any>(parseColor('hsb(219, 58%, 93%)'))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Color picker</h3>
      <ColorPicker>
        <ColorPicker.Trigger>
          <ColorSwatch :color="color" label="Pick a color" />
        </ColorPicker.Trigger>

        <ColorPicker.Popover>
          <ColorArea v-model="color" x-channel="saturation" y-channel="brightness">
            <ColorArea.Thumb />
          </ColorArea>

          <ColorSlider v-model="color" channel="hue">
            <ColorSlider.Track>
              <ColorSlider.Thumb />
            </ColorSlider.Track>
          </ColorSlider>

          <ColorField v-model="color">
            <ColorField.Group>
              <ColorField.Prefix>#</ColorField.Prefix>
              <ColorField.Input />
            </ColorField.Group>
          </ColorField>
        </ColorPicker.Popover>
      </ColorPicker>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Value: {{ color?.toString('hex') }}</h3>
    </section>
  </div>
</template>
