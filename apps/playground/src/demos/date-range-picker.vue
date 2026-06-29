<script lang="ts">
export const meta = { title: 'Date Range Picker', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { DateRangePicker } from 'vba-heroui-vue'
import { today, getLocalTimeZone } from '@internationalized/date'

const tz = getLocalTimeZone()
const value = ref<any>({ start: today(tz), end: today(tz).add({ days: 7 }) })
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Date range picker</h3>
      <DateRangePicker v-model="value">
        <DateRangePicker.Field v-slot="{ segments }">
          <DateRangePicker.Input
            v-for="segment in segments.start"
            :key="`start-${segment.part}`"
            type="start"
            :part="segment.part"
          >
            {{ segment.value }}
          </DateRangePicker.Input>
          <DateRangePicker.RangeSeparator />
          <DateRangePicker.Input
            v-for="segment in segments.end"
            :key="`end-${segment.part}`"
            type="end"
            :part="segment.part"
          >
            {{ segment.value }}
          </DateRangePicker.Input>
          <DateRangePicker.Trigger />
        </DateRangePicker.Field>
        <DateRangePicker.Content>
          <DateRangePicker.Calendar v-slot="{ weekDays, grid }">
            <DateRangePicker.Header>
              <DateRangePicker.Prev />
              <DateRangePicker.Heading />
              <DateRangePicker.Next />
            </DateRangePicker.Header>
            <div style="display: flex; gap: 1rem;">
              <DateRangePicker.Grid v-for="month in grid" :key="month.value.toString()">
                <DateRangePicker.GridHead>
                  <DateRangePicker.GridRow>
                    <DateRangePicker.HeadCell v-for="day in weekDays" :key="day">{{ day }}</DateRangePicker.HeadCell>
                  </DateRangePicker.GridRow>
                </DateRangePicker.GridHead>
                <DateRangePicker.GridBody>
                  <DateRangePicker.GridRow v-for="(weekDates, i) in month.rows" :key="`${month.value}-${i}`">
                    <DateRangePicker.Cell v-for="weekDate in weekDates" :key="weekDate.toString()" :date="weekDate">
                      <DateRangePicker.CellTrigger :day="weekDate" :month="month.value" />
                    </DateRangePicker.Cell>
                  </DateRangePicker.GridRow>
                </DateRangePicker.GridBody>
              </DateRangePicker.Grid>
            </div>
          </DateRangePicker.Calendar>
        </DateRangePicker.Content>
      </DateRangePicker>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">
        Selected: {{ value?.start?.toString() ?? '—' }} → {{ value?.end?.toString() ?? '—' }}
      </h3>
    </section>
  </div>
</template>
