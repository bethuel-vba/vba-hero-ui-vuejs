import { RadioGroupRoot } from 'reka-ui';
const props = withDefaults(defineProps(), { disabled: false, orientation: 'vertical' });
const emit = defineEmits();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ disabled: false, orientation: 'vertical' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RadioGroupRoot;
/** @type {[typeof __VLS_components.RadioGroupRoot, typeof __VLS_components.RadioGroupRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (['radio-group', props.class]) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
    required: (__VLS_ctx.required),
    name: (__VLS_ctx.name),
    orientation: (__VLS_ctx.orientation),
    dataSlot: "radio-group",
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (['radio-group', props.class]) },
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
    required: (__VLS_ctx.required),
    name: (__VLS_ctx.name),
    orientation: (__VLS_ctx.orientation),
    dataSlot: "radio-group",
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
var __VLS_9 = {};
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            RadioGroupRoot: RadioGroupRoot,
            emit: emit,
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
