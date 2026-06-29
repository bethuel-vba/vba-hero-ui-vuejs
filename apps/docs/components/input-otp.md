# Input OTP

A segmented input for one-time passcodes and verification codes.

## Import

```ts
import { InputOTP } from 'vba-heroui-vue'
```

## Usage

`modelValue` is a `string[]`, one entry per slot.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { InputOTP } from 'vba-heroui-vue'

const code = ref<string[]>([])
</script>

<template>
  <InputOTP v-model="code" :length="6" />
</template>
```

## Patterns

Restrict allowed characters with `otp` / `type`, or with the exported regex constants for your own validation.

```vue
<script setup lang="ts">
import { InputOTP, REGEXP_ONLY_DIGITS } from 'vba-heroui-vue'
</script>

<template>
  <InputOTP v-model="code" :length="4" type="number" otp />
</template>
```

Exported constants: `REGEXP_ONLY_DIGITS`, `REGEXP_ONLY_CHARS`, `REGEXP_ONLY_DIGITS_AND_CHARS`.

## Masked

```vue
<template>
  <InputOTP v-model="code" :length="6" mask />
</template>
```

## Variants and Invalid

```vue
<template>
  <InputOTP v-model="code" variant="secondary" />
  <InputOTP v-model="code" invalid />
</template>
```

## Composition

For custom grouping and separators, use the compound parts:

```vue
<template>
  <InputOTP.Root v-model="code" class="input-otp">
    <InputOTP.Group>
      <InputOTP.Slot :index="0" />
      <InputOTP.Slot :index="1" />
      <InputOTP.Slot :index="2" />
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      <InputOTP.Slot :index="3" />
      <InputOTP.Slot :index="4" />
      <InputOTP.Slot :index="5" />
    </InputOTP.Group>
  </InputOTP.Root>
</template>
```

Available parts: `InputOTP.Root`, `InputOTP.Group`, `InputOTP.Slot` (requires `index`), `InputOTP.Separator`. Also exported individually as `InputOTPRoot`, `InputOTPGroup`, `InputOTPSlot`, and `InputOTPSeparator`.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `string[]` | — | Current value, one entry per slot (use with `v-model`) |
| `defaultValue` | `string[]` | — | Initial value when uncontrolled |
| `length` | `number` | `4` | Number of slots to render |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Visual style |
| `type` | `'text' \| 'number'` | `'text'` | Accepted input type |
| `mask` | `boolean` | — | Obscure entered characters |
| `otp` | `boolean` | — | Enable OTP autocomplete behavior |
| `placeholder` | `string` | — | Placeholder per slot |
| `disabled` | `boolean` | `false` | Disable interactions |
| `invalid` | `boolean` | `false` | Mark the field as invalid |
| `id` | `string` | — | Element id |
| `name` | `string` | — | Form field name |
| `class` | `string` | — | Additional CSS classes |

## Events

| Event | Payload | Description |
|-------|---------|-------------|
| `update:modelValue` | `string[]` | Fired when any slot changes |
| `complete` | `string[]` | Fired when all slots are filled |

## Customization

`InputOTP` exposes its style variants for advanced composition:

```ts
import { inputOtpVariants, type InputOtpVariants } from 'vba-heroui-vue'

const className = inputOtpVariants({ variant: 'secondary' })
```
