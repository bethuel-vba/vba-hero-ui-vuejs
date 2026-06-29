<script lang="ts">
export const meta = { title: 'Date Input Group', category: 'Date & Time' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { DateInputGroup, DateField } from 'vba-heroui-vue'
import { today, getLocalTimeZone } from '@internationalized/date'

const value = ref<any>(today(getLocalTimeZone()))

const calendarIcon =
  'M5 1.75a.75.75 0 0 0-1.5 0V3h-.75A1.75 1.75 0 0 0 1 4.75v8.5C1 14.216 1.784 15 2.75 15h10.5A1.75 1.75 0 0 0 15 13.25v-8.5A1.75 1.75 0 0 0 13.25 3h-.75V1.75a.75.75 0 0 0-1.5 0V3H5V1.75ZM2.5 6h11v7.25a.25.25 0 0 1-.25.25H2.75a.25.25 0 0 1-.25-.25V6Z'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Prefix + field segments</h3>
      <DateInputGroup>
        <DateInputGroup.Prefix>
          <svg viewBox="0 0 16 16" fill="currentColor" width="1em" height="1em" aria-hidden="true">
            <path :d="calendarIcon" />
          </svg>
        </DateInputGroup.Prefix>
        <DateInputGroup.InputContainer>
          <DateField v-model="value">
            <template #default="{ segments }">
              <DateField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
                {{ segment.value }}
              </DateField.Input>
            </template>
          </DateField>
        </DateInputGroup.InputContainer>
      </DateInputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Secondary variant + suffix</h3>
      <DateInputGroup variant="secondary">
        <DateInputGroup.InputContainer>
          <DateField :default-value="value">
            <template #default="{ segments }">
              <DateField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
                {{ segment.value }}
              </DateField.Input>
            </template>
          </DateField>
        </DateInputGroup.InputContainer>
        <DateInputGroup.Suffix>UTC</DateInputGroup.Suffix>
      </DateInputGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Invalid state</h3>
      <DateInputGroup invalid>
        <DateInputGroup.InputContainer>
          <DateField :default-value="value">
            <template #default="{ segments }">
              <DateField.Input v-for="segment in segments" :key="segment.part" :part="segment.part">
                {{ segment.value }}
              </DateField.Input>
            </template>
          </DateField>
        </DateInputGroup.InputContainer>
      </DateInputGroup>
    </section>
  </div>
</template>
