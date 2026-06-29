import InputOtp from './InputOtp.vue';
import { PinInputRoot, PinInputInput } from 'reka-ui';
import { defineComponent, h } from 'vue';
const InputOtpGroup = defineComponent({
    name: 'InputOTPGroup',
    setup(_, { slots, attrs }) {
        return () => h('div', { class: 'input-otp__group', 'data-slot': 'input-otp-group', ...attrs }, slots.default?.());
    },
});
const InputOtpSlot = defineComponent({
    name: 'InputOTPSlot',
    props: { index: { type: Number, required: true } },
    setup(props, { attrs }) {
        return () => h(PinInputInput, { index: props.index, class: 'input-otp__slot', 'data-slot': 'input-otp-slot', ...attrs });
    },
});
const InputOtpSeparator = defineComponent({
    name: 'InputOTPSeparator',
    setup(_, { attrs }) {
        return () => h('div', { class: 'input-otp__separator', 'data-slot': 'input-otp-separator', ...attrs });
    },
});
const CompoundInputOtp = Object.assign(InputOtp, {
    Root: PinInputRoot,
    Group: InputOtpGroup,
    Slot: InputOtpSlot,
    Separator: InputOtpSeparator,
});
export { CompoundInputOtp as InputOTP, PinInputRoot as InputOTPRoot, InputOtpGroup as InputOTPGroup, InputOtpSlot as InputOTPSlot, InputOtpSeparator as InputOTPSeparator, };
export { inputOtpVariants } from './input-otp.styles';
export const REGEXP_ONLY_DIGITS = '^\\d+$';
export const REGEXP_ONLY_CHARS = '^[a-zA-Z]+$';
export const REGEXP_ONLY_DIGITS_AND_CHARS = '^[a-zA-Z0-9]+$';
