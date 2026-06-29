<script lang="ts">
export const meta = { title: 'Radio', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Radio, RadioItem, Label } from 'vba-heroui-vue'

const plan = ref('premium')
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Plans</h3>
      <Radio v-model="plan" name="plan">
        <Label>Choose a plan</Label>
        <RadioItem value="basic">
          <template #label>Basic</template>
          <template #description>100 messages per month.</template>
        </RadioItem>
        <RadioItem value="premium">
          <template #label>Premium</template>
          <template #description>Unlimited messages.</template>
        </RadioItem>
        <RadioItem value="business" disabled>
          <template #label>Business (disabled)</template>
        </RadioItem>
      </Radio>
      <p class="mt-3 text-sm text-muted">Selected: {{ plan }}</p>
    </section>
  </div>
</template>
