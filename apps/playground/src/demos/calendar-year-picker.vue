<script lang="ts">
export const meta = { title: 'Calendar Year Picker', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { CalendarYearPicker } from 'vba-heroui-vue'
import { today, getLocalTimeZone } from '@internationalized/date'

const value = ref<any>(today(getLocalTimeZone()))
const open = ref(true)
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Year picker</h3>
      <CalendarYearPicker v-model="value" :open="open" v-slot="{ grid }">
        <CalendarYearPicker.Trigger :open="open" @toggle="open = !open">
          <CalendarYearPicker.TriggerHeading>{{ value?.year ?? 'Pick a year' }}</CalendarYearPicker.TriggerHeading>
          <CalendarYearPicker.TriggerIndicator />
        </CalendarYearPicker.Trigger>

        <CalendarYearPicker.Grid v-if="open">
          <CalendarYearPicker.GridBody>
            <CalendarYearPicker.GridRow v-for="(yearRow, i) in grid.rows" :key="i">
              <CalendarYearPicker.Cell v-for="yearDate in yearRow" :key="yearDate.toString()" :date="yearDate">
                <CalendarYearPicker.CellTrigger :year="yearDate" v-slot="{ yearValue }">
                  {{ yearValue }}
                </CalendarYearPicker.CellTrigger>
              </CalendarYearPicker.Cell>
            </CalendarYearPicker.GridRow>
          </CalendarYearPicker.GridBody>
        </CalendarYearPicker.Grid>
      </CalendarYearPicker>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Selected year: {{ value?.year ?? '—' }}</h3>
    </section>
  </div>
</template>
