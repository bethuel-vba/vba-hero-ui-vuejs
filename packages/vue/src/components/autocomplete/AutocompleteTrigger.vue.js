import { AutocompleteAnchor, AutocompleteInput, AutocompleteTrigger } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), { fullWidth: false });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ fullWidth: false });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.AutocompleteAnchor;
/** @type {[typeof __VLS_components.AutocompleteAnchor, typeof __VLS_components.AutocompleteAnchor, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    dataSlot: "autocomplete-trigger",
    ...{ class: (__VLS_ctx.cn('autocomplete__trigger', __VLS_ctx.fullWidth && 'autocomplete__trigger--full-width', props.class)) },
}));
const __VLS_2 = __VLS_1({
    dataSlot: "autocomplete-trigger",
    ...{ class: (__VLS_ctx.cn('autocomplete__trigger', __VLS_ctx.fullWidth && 'autocomplete__trigger--full-width', props.class)) },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_5 = {}.AutocompleteInput;
/** @type {[typeof __VLS_components.AutocompleteInput, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    dataSlot: "autocomplete-value",
    ...{ class: "autocomplete__value" },
    placeholder: (__VLS_ctx.placeholder),
}));
const __VLS_7 = __VLS_6({
    dataSlot: "autocomplete-value",
    ...{ class: "autocomplete__value" },
    placeholder: (__VLS_ctx.placeholder),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
const __VLS_9 = {}.AutocompleteTrigger;
/** @type {[typeof __VLS_components.AutocompleteTrigger, typeof __VLS_components.AutocompleteTrigger, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    dataSlot: "autocomplete-indicator",
    ...{ class: "autocomplete__indicator" },
}));
const __VLS_11 = __VLS_10({
    dataSlot: "autocomplete-indicator",
    ...{ class: "autocomplete__indicator" },
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
var __VLS_13 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    'data-slot': "autocomplete-default-indicator",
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
var __VLS_12;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['autocomplete__value']} */ ;
/** @type {__VLS_StyleScopedClasses['autocomplete__indicator']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AutocompleteAnchor: AutocompleteAnchor,
            AutocompleteInput: AutocompleteInput,
            AutocompleteTrigger: AutocompleteTrigger,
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
