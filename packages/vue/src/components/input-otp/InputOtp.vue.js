import { PinInputRoot, PinInputInput } from 'reka-ui';
import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
import { inputOtpVariants } from './input-otp.styles';
const props = withDefaults(defineProps(), {
    length: 4,
    variant: 'primary',
    type: 'text',
    disabled: false,
    invalid: false,
});
const emit = defineEmits();
const rootClass = computed(() => cn(inputOtpVariants({ variant: props.variant }), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    length: 4,
    variant: 'primary',
    type: 'text',
    disabled: false,
    invalid: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.PinInputRoot;
/** @type {[typeof __VLS_components.PinInputRoot, typeof __VLS_components.PinInputRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onComplete': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    type: (__VLS_ctx.type),
    mask: (__VLS_ctx.mask),
    otp: (__VLS_ctx.otp),
    placeholder: (__VLS_ctx.placeholder),
    disabled: (__VLS_ctx.disabled),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
    dataDisabled: (__VLS_ctx.disabled || undefined),
    dataInvalid: (__VLS_ctx.invalid || undefined),
    dataSlot: "input-otp",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ 'onComplete': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    type: (__VLS_ctx.type),
    mask: (__VLS_ctx.mask),
    otp: (__VLS_ctx.otp),
    placeholder: (__VLS_ctx.placeholder),
    disabled: (__VLS_ctx.disabled),
    id: (__VLS_ctx.id),
    name: (__VLS_ctx.name),
    dataDisabled: (__VLS_ctx.disabled || undefined),
    dataInvalid: (__VLS_ctx.invalid || undefined),
    dataSlot: "input-otp",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:modelValue': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
const __VLS_8 = {
    onComplete: (...[$event]) => {
        __VLS_ctx.emit('complete', $event);
    }
};
var __VLS_9 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "input-otp__group" },
    'data-slot': "input-otp-group",
});
for (const [i] of __VLS_getVForSourceType((__VLS_ctx.length))) {
    const __VLS_10 = {}.PinInputInput;
    /** @type {[typeof __VLS_components.PinInputInput, ]} */ ;
    // @ts-ignore
    const __VLS_11 = __VLS_asFunctionalComponent(__VLS_10, new __VLS_10({
        key: (i - 1),
        index: (i - 1),
        ...{ class: "input-otp__slot" },
        dataDisabled: (__VLS_ctx.disabled || undefined),
        dataInvalid: (__VLS_ctx.invalid || undefined),
        dataSlot: "input-otp-slot",
    }));
    const __VLS_12 = __VLS_11({
        key: (i - 1),
        index: (i - 1),
        ...{ class: "input-otp__slot" },
        dataDisabled: (__VLS_ctx.disabled || undefined),
        dataInvalid: (__VLS_ctx.invalid || undefined),
        dataSlot: "input-otp-slot",
    }, ...__VLS_functionalComponentArgsRest(__VLS_11));
}
var __VLS_14 = {};
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['input-otp__group']} */ ;
/** @type {__VLS_StyleScopedClasses['input-otp__slot']} */ ;
// @ts-ignore
var __VLS_15 = __VLS_14;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            PinInputRoot: PinInputRoot,
            PinInputInput: PinInputInput,
            emit: emit,
            rootClass: rootClass,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
