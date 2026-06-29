import { AutocompleteItem, AutocompleteItemIndicator } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.AutocompleteItem;
/** @type {[typeof __VLS_components.AutocompleteItem, typeof __VLS_components.AutocompleteItem, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    dataSlot: "list-box-item",
    ...{ class: (__VLS_ctx.cn('list-box-item', props.class)) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
}));
const __VLS_2 = __VLS_1({
    dataSlot: "list-box-item",
    ...{ class: (__VLS_ctx.cn('list-box-item', props.class)) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    'data-slot': "label",
});
var __VLS_5 = {};
const __VLS_7 = {}.AutocompleteItemIndicator;
/** @type {[typeof __VLS_components.AutocompleteItemIndicator, typeof __VLS_components.AutocompleteItemIndicator, ]} */ ;
// @ts-ignore
const __VLS_8 = __VLS_asFunctionalComponent(__VLS_7, new __VLS_7({
    dataSlot: "list-box-item-indicator",
    ...{ class: "list-box-item__indicator" },
}));
const __VLS_9 = __VLS_8({
    dataSlot: "list-box-item-indicator",
    ...{ class: "list-box-item__indicator" },
}, ...__VLS_functionalComponentArgsRest(__VLS_8));
__VLS_10.slots.default;
var __VLS_11 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    'data-slot': "list-box-item-indicator--checkmark",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "2",
    'stroke-linecap': "round",
    'stroke-linejoin': "round",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.polyline)({
    points: "1 9 7 14 15 4",
});
var __VLS_10;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['list-box-item__indicator']} */ ;
// @ts-ignore
var __VLS_6 = __VLS_5, __VLS_12 = __VLS_11;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AutocompleteItem: AutocompleteItem,
            AutocompleteItemIndicator: AutocompleteItemIndicator,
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
