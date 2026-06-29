<script lang="ts">
export const meta = { title: 'Number Field', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { NumberField, Label, Description } from 'vba-heroui-vue'
const quantity = ref(3)
const price = ref(19.99)
const stepped = ref(50)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default</h3>
      <div class="space-y-1 max-w-[200px]">
        <Label for="nf-qty">Quantity</Label>
        <NumberField id="nf-qty" v-model="quantity" :min="0" :max="10" />
        <Description>Between 0 and 10.</Description>
      </div>
      <p class="mt-2 text-xs text-muted">Value: {{ quantity }}</p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Currency format</h3>
      <NumberField
        v-model="price"
        class="max-w-[220px]"
        :min="0"
        :step="0.01"
        :format-options="{ style: 'currency', currency: 'USD' }"
      />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Step of 10</h3>
      <NumberField v-model="stepped" class="max-w-[200px]" :min="0" :max="100" :step="10" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <NumberField :default-value="5" class="max-w-[200px]" disabled />
    </section>
  </div>
</template>
