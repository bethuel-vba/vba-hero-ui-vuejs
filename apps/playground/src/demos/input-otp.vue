<script lang="ts">
export const meta = { title: 'Input OTP', category: 'Forms' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { InputOTP, Label } from 'vba-heroui-vue'
const code = ref<string[]>([])
const pin = ref<string[]>([])
const completed = ref('')
function onComplete(v: string[]) {
  completed.value = v.join('')
}
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default (4 digits)</h3>
      <InputOTP v-model="code" :length="4" :otp="true" type="number" @complete="onComplete" />
      <p class="mt-2 text-xs text-muted">Value: {{ code.join('') || '—' }} <span v-if="completed">· completed: {{ completed }}</span></p>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Six digits with label</h3>
      <div class="space-y-1">
        <Label>Verification code</Label>
        <InputOTP v-model="pin" :length="6" :otp="true" type="number" />
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Masked</h3>
      <InputOTP :length="4" :mask="true" type="number" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Secondary variant</h3>
      <InputOTP :length="4" variant="secondary" :otp="true" type="number" />
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <InputOTP :length="4" disabled :default-value="['1', '2', '3', '4']" />
    </section>
  </div>
</template>
