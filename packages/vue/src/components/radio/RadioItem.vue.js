import { RadioGroupItem, RadioGroupIndicator } from 'reka-ui';
import { useSlots } from 'vue';
const props = withDefaults(defineProps(), { disabled: false });
const slots = useSlots();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ disabled: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RadioGroupItem;
/** @type {[typeof __VLS_components.RadioGroupItem, typeof __VLS_components.RadioGroupItem, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (['radio', props.class]) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    dataSlot: "radio",
}));
const __VLS_2 = __VLS_1({
    ...{ class: (['radio', props.class]) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    dataSlot: "radio",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: "radio__control" },
    'data-slot': "radio-control",
});
const __VLS_5 = {}.RadioGroupIndicator;
/** @type {[typeof __VLS_components.RadioGroupIndicator, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    ...{ class: "radio__indicator" },
    dataSlot: "radio-indicator",
}));
const __VLS_7 = __VLS_6({
    ...{ class: "radio__indicator" },
    dataSlot: "radio-indicator",
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
if (__VLS_ctx.slots.default || __VLS_ctx.slots.label || __VLS_ctx.slots.description) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: "radio__content" },
        'data-slot': "radio-content",
    });
    var __VLS_9 = {};
    if (__VLS_ctx.slots.label) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            'data-slot': "label",
        });
        var __VLS_11 = {};
    }
    if (__VLS_ctx.slots.description) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            'data-slot': "description",
        });
        var __VLS_13 = {};
    }
}
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['radio__control']} */ ;
/** @type {__VLS_StyleScopedClasses['radio__indicator']} */ ;
/** @type {__VLS_StyleScopedClasses['radio__content']} */ ;
// @ts-ignore
var __VLS_10 = __VLS_9, __VLS_12 = __VLS_11, __VLS_14 = __VLS_13;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            RadioGroupItem: RadioGroupItem,
            RadioGroupIndicator: RadioGroupIndicator,
            slots: slots,
        };
    },
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
