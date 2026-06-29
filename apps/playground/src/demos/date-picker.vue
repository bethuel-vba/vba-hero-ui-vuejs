<script lang="ts">
export const meta = { title: 'Date Picker', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { DatePicker } from 'vba-heroui-vue'
import { today, getLocalTimeZone } from '@internationalized/date'

const value = ref<any>(today(getLocalTimeZone()))
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Date picker</h3>
      <DatePicker v-model="value">
        <DatePicker.Field v-slot="{ segments }">
          <DatePicker.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
            {{ segment.value }}
          </DatePicker.Input>
          <DatePicker.Trigger />
        </DatePicker.Field>
        <DatePicker.Content>
          <DatePicker.Calendar v-slot="{ weekDays, grid }">
            <DatePicker.Header>
              <DatePicker.Prev />
              <DatePicker.Heading />
              <DatePicker.Next />
            </DatePicker.Header>
            <DatePicker.Grid v-for="month in grid" :key="month.value.toString()">
              <DatePicker.GridHead>
                <DatePicker.GridRow>
                  <DatePicker.HeadCell v-for="day in weekDays" :key="day">{{ day }}</DatePicker.HeadCell>
                </DatePicker.GridRow>
              </DatePicker.GridHead>
              <DatePicker.GridBody>
                <DatePicker.GridRow v-for="(weekDates, i) in month.rows" :key="`${month.value}-${i}`">
                  <DatePicker.Cell v-for="weekDate in weekDates" :key="weekDate.toString()" :date="weekDate">
                    <DatePicker.CellTrigger :day="weekDate" :month="month.value" />
                  </DatePicker.Cell>
                </DatePicker.GridRow>
              </DatePicker.GridBody>
            </DatePicker.Grid>
          </DatePicker.Calendar>
        </DatePicker.Content>
      </DatePicker>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Selected: {{ value?.toString() ?? '—' }}</h3>
    </section>
  </div>
</template>
