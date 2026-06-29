<script lang="ts">
export const meta = { title: 'Date Field', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { DateField } from 'vba-heroui-vue'
import { today, getLocalTimeZone } from '@internationalized/date'

const value = ref<any>(today(getLocalTimeZone()))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Date only</h3>
      <DateField v-model="value">
        <template #default="{ segments }">
          <DateField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
            {{ segment.value }}
          </DateField.Input>
        </template>
      </DateField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Date + time (24h)</h3>
      <DateField granularity="minute" :hour-cycle="24">
        <template #default="{ segments }">
          <DateField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
            {{ segment.value }}
          </DateField.Input>
        </template>
      </DateField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <DateField disabled :default-value="value">
        <template #default="{ segments }">
          <DateField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
            {{ segment.value }}
          </DateField.Input>
        </template>
      </DateField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Selected: {{ value?.toString() ?? '—' }}</h3>
    </section>
  </div>
</template>
