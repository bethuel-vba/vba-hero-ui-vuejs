<script lang="ts">
export const meta = { title: 'Color Field', category: 'Color' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ColorField } from 'vba-heroui-vue'
import { parseColor } from 'reka-ui'

const color = ref<any>(parseColor('#ff0000'))
const hue = ref<any>(parseColor('hsl(220, 90%, 56%)'))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Hex field</h3>
      <ColorField v-model="color">
        <ColorField.Group>
          <ColorField.Prefix>#</ColorField.Prefix>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single channel (hue)</h3>
      <ColorField v-model="hue" channel="hue" :step="1">
        <ColorField.Group>
          <ColorField.Input />
          <ColorField.Suffix>°</ColorField.Suffix>
        </ColorField.Group>
      </ColorField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Value: {{ color?.toString('hex') }}</h3>
    </section>
  </div>
</template>
