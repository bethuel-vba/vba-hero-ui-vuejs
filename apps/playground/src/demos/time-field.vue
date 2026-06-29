<script lang="ts">
export const meta = { title: 'Time Field', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { TimeField } from 'vba-heroui-vue'
import { Time } from '@internationalized/date'

const value = ref<any>(new Time(11, 30))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Time</h3>
      <TimeField v-model="value">
        <template #default="{ segments }">
          <TimeField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
            {{ segment.value }}
          </TimeField.Input>
        </template>
      </TimeField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">24-hour cycle</h3>
      <TimeField :hour-cycle="24" :default-value="value">
        <template #default="{ segments }">
          <TimeField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
            {{ segment.value }}
          </TimeField.Input>
        </template>
      </TimeField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">With seconds</h3>
      <TimeField granularity="second" :default-value="value">
        <template #default="{ segments }">
          <TimeField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
            {{ segment.value }}
          </TimeField.Input>
        </template>
      </TimeField>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Selected: {{ value?.toString() ?? '—' }}</h3>
    </section>
  </div>
</template>
