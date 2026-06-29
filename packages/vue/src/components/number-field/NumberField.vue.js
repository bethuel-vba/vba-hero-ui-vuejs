import { NumberFieldRoot, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement } from 'reka-ui';
import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    disabled: false,
    readonly: false,
    fullWidth: false,
});
const emit = defineEmits();
const rootClass = computed(() => cn('number-field', props.fullWidth && 'number-field--full-width', props.class));
const groupClass = computed(() => cn('number-field__group', props.fullWidth && 'number-field__group--full-width'));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    disabled: false,
    readonly: false,
    fullWidth: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.NumberFieldRoot;
/** @type {[typeof __VLS_components.NumberFieldRoot, typeof __VLS_components.NumberFieldRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    min: (__VLS_ctx.min),
    max: (__VLS_ctx.max),
    step: (__VLS_ctx.step),
    disabled: (__VLS_ctx.disabled),
    readonly: (__VLS_ctx.readonly),
    required: (__VLS_ctx.required),
    name: (__VLS_ctx.name),
    id: (__VLS_ctx.id),
    formatOptions: (__VLS_ctx.formatOptions),
    locale: (__VLS_ctx.locale),
    dataSlot: "number-field",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.rootClass) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    min: (__VLS_ctx.min),
    max: (__VLS_ctx.max),
    step: (__VLS_ctx.step),
    disabled: (__VLS_ctx.disabled),
    readonly: (__VLS_ctx.readonly),
    required: (__VLS_ctx.required),
    name: (__VLS_ctx.name),
    id: (__VLS_ctx.id),
    formatOptions: (__VLS_ctx.formatOptions),
    locale: (__VLS_ctx.locale),
    dataSlot: "number-field",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:modelValue': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.groupClass) },
    'data-slot': "number-field-group",
    'data-disabled': (__VLS_ctx.disabled || undefined),
});
const __VLS_9 = {}.NumberFieldDecrement;
/** @type {[typeof __VLS_components.NumberFieldDecrement, typeof __VLS_components.NumberFieldDecrement, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    slot: ('decrement'),
    ...{ class: "number-field__decrement-button" },
    dataSlot: "number-field-decrement-button",
}));
const __VLS_11 = __VLS_10({
    slot: ('decrement'),
    ...{ class: "number-field__decrement-button" },
    dataSlot: "number-field-decrement-button",
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "1.5",
    'data-slot': "number-field-decrement-button-icon",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    d: "M3.5 8h9",
    'stroke-linecap': "round",
});
var __VLS_12;
const __VLS_13 = {}.NumberFieldInput;
/** @type {[typeof __VLS_components.NumberFieldInput, ]} */ ;
// @ts-ignore
const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
    ...{ class: "number-field__input" },
    placeholder: (__VLS_ctx.placeholder),
    dataSlot: "number-field-input",
}));
const __VLS_15 = __VLS_14({
    ...{ class: "number-field__input" },
    placeholder: (__VLS_ctx.placeholder),
    dataSlot: "number-field-input",
}, ...__VLS_functionalComponentArgsRest(__VLS_14));
const __VLS_17 = {}.NumberFieldIncrement;
/** @type {[typeof __VLS_components.NumberFieldIncrement, typeof __VLS_components.NumberFieldIncrement, ]} */ ;
// @ts-ignore
const __VLS_18 = __VLS_asFunctionalComponent(__VLS_17, new __VLS_17({
    slot: ('increment'),
    ...{ class: "number-field__increment-button" },
    dataSlot: "number-field-increment-button",
}));
const __VLS_19 = __VLS_18({
    slot: ('increment'),
    ...{ class: "number-field__increment-button" },
    dataSlot: "number-field-increment-button",
}, ...__VLS_functionalComponentArgsRest(__VLS_18));
__VLS_20.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "1.5",
    'data-slot': "number-field-increment-button-icon",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    d: "M8 3.5v9M3.5 8h9",
    'stroke-linecap': "round",
});
var __VLS_20;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['number-field__decrement-button']} */ ;
/** @type {__VLS_StyleScopedClasses['number-field__input']} */ ;
/** @type {__VLS_StyleScopedClasses['number-field__increment-button']} */ ;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            NumberFieldRoot: NumberFieldRoot,
            NumberFieldInput: NumberFieldInput,
            NumberFieldIncrement: NumberFieldIncrement,
            NumberFieldDecrement: NumberFieldDecrement,
            emit: emit,
            rootClass: rootClass,
            groupClass: groupClass,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
