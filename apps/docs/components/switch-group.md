# Switch Group

A layout container that arranges a set of `Switch` controls. It is presentational only — each switch keeps its own `v-model`.

## Import

```ts
import { SwitchGroup, Switch, Label } from 'vba-heroui-vue'
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { SwitchGroup, Switch, Label } from 'vba-heroui-vue'

const wifi = ref(true)
const bluetooth = ref(false)
const airplane = ref(false)
</script>

<template>
  <SwitchGroup>
    <Label class="flex items-center justify-between gap-2">
      Wi-Fi <Switch v-model="wifi" />
    </Label>
    <Label class="flex items-center justify-between gap-2">
      Bluetooth <Switch v-model="bluetooth" />
    </Label>
    <Label class="flex items-center justify-between gap-2">
      Airplane mode <Switch v-model="airplane" />
    </Label>
  </SwitchGroup>
</template>
```

## Orientation

```vue
<template>
  <SwitchGroup orientation="horizontal">
    <Switch />
    <Switch />
  </SwitchGroup>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Layout direction of the contained switches |
| `class` | `string` | — | Additional CSS classes |

## Customization

`SwitchGroup` exposes its style variants for advanced composition:

```ts
import { switchGroupVariants, type SwitchGroupVariants } from 'vba-heroui-vue'

const className = switchGroupVariants({ orientation: 'horizontal' })
```
