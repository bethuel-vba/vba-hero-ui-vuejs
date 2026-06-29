<script lang="ts">
export const meta = { title: 'Calendar', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Calendar } from 'vba-heroui-vue'
import { today, getLocalTimeZone } from '@internationalized/date'

const value = ref<any>(today(getLocalTimeZone()))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Single date</h3>
      <Calendar v-model="value" v-slot="{ weekDays, grid }">
        <Calendar.Header>
          <Calendar.Prev />
          <Calendar.Heading />
          <Calendar.Next />
        </Calendar.Header>
        <div style="display: flex; gap: 1rem;">
          <Calendar.Grid v-for="month in grid" :key="month.value.toString()">
            <Calendar.GridHead>
              <Calendar.GridRow>
                <Calendar.HeadCell v-for="day in weekDays" :key="day">{{ day }}</Calendar.HeadCell>
              </Calendar.GridRow>
            </Calendar.GridHead>
            <Calendar.GridBody>
              <Calendar.GridRow v-for="(weekDates, i) in month.rows" :key="`${month.value}-${i}`">
                <Calendar.Cell v-for="weekDate in weekDates" :key="weekDate.toString()" :date="weekDate">
                  <Calendar.CellTrigger :day="weekDate" :month="month.value" />
                </Calendar.Cell>
              </Calendar.GridRow>
            </Calendar.GridBody>
          </Calendar.Grid>
        </div>
      </Calendar>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Selected: {{ value?.toString() ?? '—' }}</h3>
    </section>
  </div>
</template>
