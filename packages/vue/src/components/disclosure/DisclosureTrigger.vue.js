import { CollapsibleTrigger } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.CollapsibleTrigger;
/** @type {[typeof __VLS_components.CollapsibleTrigger, typeof __VLS_components.CollapsibleTrigger, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    dataSlot: "disclosure-trigger",
    ...{ class: (__VLS_ctx.cn('disclosure__trigger', props.class)) },
}));
const __VLS_2 = __VLS_1({
    dataSlot: "disclosure-trigger",
    ...{ class: (__VLS_ctx.cn('disclosure__trigger', props.class)) },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
var __VLS_7 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    'data-slot': "disclosure-indicator",
    ...{ class: "disclosure__indicator" },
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
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['disclosure__indicator']} */ ;
// @ts-ignore
var __VLS_6 = __VLS_5, __VLS_8 = __VLS_7;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            CollapsibleTrigger: CollapsibleTrigger,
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
