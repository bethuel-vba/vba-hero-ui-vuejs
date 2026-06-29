<script lang="ts">
export const meta = { title: 'Range Calendar', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { RangeCalendar } from 'vba-heroui-vue'
import { today, getLocalTimeZone } from '@internationalized/date'

const tz = getLocalTimeZone()
const value = ref<any>({ start: today(tz), end: today(tz).add({ days: 5 }) })
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Date range</h3>
      <RangeCalendar v-model="value" v-slot="{ weekDays, grid }">
        <RangeCalendar.Header>
          <RangeCalendar.Prev />
          <RangeCalendar.Heading />
          <RangeCalendar.Next />
        </RangeCalendar.Header>
        <div style="display: flex; gap: 1rem;">
          <RangeCalendar.Grid v-for="month in grid" :key="month.value.toString()">
            <RangeCalendar.GridHead>
              <RangeCalendar.GridRow>
                <RangeCalendar.HeadCell v-for="day in weekDays" :key="day">{{ day }}</RangeCalendar.HeadCell>
              </RangeCalendar.GridRow>
            </RangeCalendar.GridHead>
            <RangeCalendar.GridBody>
              <RangeCalendar.GridRow v-for="(weekDates, i) in month.rows" :key="`${month.value}-${i}`">
                <RangeCalendar.Cell v-for="weekDate in weekDates" :key="weekDate.toString()" :date="weekDate">
                  <RangeCalendar.CellTrigger :day="weekDate" :month="month.value" />
                </RangeCalendar.Cell>
              </RangeCalendar.GridRow>
            </RangeCalendar.GridBody>
          </RangeCalendar.Grid>
        </div>
      </RangeCalendar>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">
        Selected: {{ value?.start?.toString() ?? '—' }} → {{ value?.end?.toString() ?? '—' }}
      </h3>
    </section>
  </div>
</template>
