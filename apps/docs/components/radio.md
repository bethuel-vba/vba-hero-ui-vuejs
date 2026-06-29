# Radio

A single-select control group. `Radio` is the group root and `Radio.Item` (also exported as `RadioItem`) renders each option.

## Import

```ts
import { Radio, RadioItem, Label } from 'vba-heroui-vue'
```

`Radio.Item` is available as a compound part of `Radio`, equivalent to the standalone `RadioItem` export.

## Usage

The group's `v-model` is the `value` of the selected item.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Radio, Label } from 'vba-heroui-vue'

const plan = ref('free')
</script>

<template>
  <Radio v-model="plan">
    <Label class="flex items-center gap-2">
      <Radio.Item value="free" /> Free
    </Label>
    <Label class="flex items-center gap-2">
      <Radio.Item value="pro" /> Pro
    </Label>
    <Label class="flex items-center gap-2">
      <Radio.Item value="team" /> Team
    </Label>
  </Radio>
</template>
```

## Disabled

Disable the whole group or an individual item.

```vue
<template>
  <Radio v-model="plan" disabled>
    <Radio.Item value="free" />
    <Radio.Item value="pro" />
  </Radio>

  <Radio v-model="plan">
    <Radio.Item value="free" />
    <Radio.Item value="pro" disabled />
  </Radio>
</template>
```

## Radio Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string` | — | Selected item value (use with `v-model`) |
| `disabled` | `boolean` | `false` | Disable the entire group |
| `class` | `string` | — | Additional CSS classes |

## Radio.Item Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | — | Value submitted when this item is selected (required) |
| `disabled` | `boolean` | `false` | Disable this item |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string` | Fired by `Radio` when the selection changes |
