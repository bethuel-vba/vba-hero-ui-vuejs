# Date Input Group

A styled container that wraps date/time segments with optional prefix and suffix
adornments. Used as the visual shell for fields and pickers.

## Import

```ts
import { DateInputGroup } from 'vba-heroui-vue'
```

`DateInputGroup` is compound:

| Component | Description |
|-----------|-------------|
| `DateInputGroup.Root` | The group container (`role="group"`) |
| `DateInputGroup.Prefix` | Leading adornment (icon, label) |
| `DateInputGroup.Suffix` | Trailing adornment (icon, button) |
| `DateInputGroup.InputContainer` | Wraps the editable segments |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DateField, DateInputGroup } from 'vba-heroui-vue'
import { parseDate, type DateValue } from '@internationalized/date'

const value = ref<DateValue>(parseDate('2024-01-01'))
</script>

<template>
  <DateInputGroup>
    <DateInputGroup.Prefix>
      <CalendarIcon />
    </DateInputGroup.Prefix>
    <DateInputGroup.InputContainer>
      <DateField v-model="value">
        <template #default="{ segments }">
          <DateField.Input
            v-for="segment in segments"
            :key="segment.part"
            :part="segment.part"
          >
            {{ segment.value }}
          </DateField.Input>
        </template>
      </DateField>
    </DateInputGroup.InputContainer>
    <DateInputGroup.Suffix>
      <button type="button" aria-label="Open calendar">▾</button>
    </DateInputGroup.Suffix>
  </DateInputGroup>
</template>
```

## Variants

```vue
<template>
  <DateInputGroup variant="primary">…</DateInputGroup>
  <DateInputGroup variant="secondary">…</DateInputGroup>
</template>
```

## States

```vue
<template>
  <DateInputGroup invalid>…</DateInputGroup>
  <DateInputGroup disabled>…</DateInputGroup>
  <DateInputGroup full-width>…</DateInputGroup>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `fullWidth` | `boolean` | `false` | Expand to full width |
| `invalid` | `boolean` | `false` | Apply invalid styling (`data-invalid`) |
| `disabled` | `boolean` | `false` | Apply disabled styling (`data-disabled`) |

`DateInputGroup.Prefix`, `.Suffix`, and `.InputContainer` are plain layout
wrappers and take no props of their own.

## Customization

The group exposes the `dateInputGroupVariants` helper and BEM classes
(`date-input-group`, `date-input-group__prefix`, `date-input-group__suffix`,
`date-input-group__input-container`) you can target in your theme.
