import { ComboboxAnchor, ComboboxInput, ComboboxTrigger } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), { fullWidth: false });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ fullWidth: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ComboboxAnchor;
/** @type {[typeof __VLS_components.ComboboxAnchor, typeof __VLS_components.ComboboxAnchor, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.cn('combo-box__input-group', __VLS_ctx.fullWidth && 'combo-box__input-group--full-width', props.class)) },
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.cn('combo-box__input-group', __VLS_ctx.fullWidth && 'combo-box__input-group--full-width', props.class)) },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_5 = {}.ComboboxInput;
/** @type {[typeof __VLS_components.ComboboxInput, typeof __VLS_components.ComboboxInput, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    dataSlot: "input",
    ...{ class: "input" },
    placeholder: (__VLS_ctx.placeholder),
}));
const __VLS_7 = __VLS_6({
    dataSlot: "input",
    ...{ class: "input" },
    placeholder: (__VLS_ctx.placeholder),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
__VLS_8.slots.default;
var __VLS_9 = {};
var __VLS_8;
const __VLS_11 = {}.ComboboxTrigger;
/** @type {[typeof __VLS_components.ComboboxTrigger, typeof __VLS_components.ComboboxTrigger, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({
    dataSlot: "combo-box-trigger",
    ...{ class: "combo-box__trigger" },
}));
const __VLS_13 = __VLS_12({
    dataSlot: "combo-box-trigger",
    ...{ class: "combo-box__trigger" },
}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
var __VLS_15 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    'data-slot': "combo-box-trigger-default-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "2",
    'stroke-linecap': "round",
    'stroke-linejoin': "round",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.polyline)({
    points: "6 9 12 15 18 9",
});
var __VLS_14;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['input']} */ ;
/** @type {__VLS_StyleScopedClasses['combo-box__trigger']} */ ;
// @ts-ignore
var __VLS_10 = __VLS_9, __VLS_16 = __VLS_15;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ComboboxAnchor: ComboboxAnchor,
            ComboboxInput: ComboboxInput,
            ComboboxTrigger: ComboboxTrigger,
            cn: cn,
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
