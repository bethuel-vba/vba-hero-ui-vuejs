import { AccordionItem, AccordionHeader, AccordionTrigger, AccordionContent } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.AccordionItem;
/** @type {[typeof __VLS_components.AccordionItem, typeof __VLS_components.AccordionItem, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    dataSlot: "disclosure",
    ...{ class: (__VLS_ctx.cn('disclosure', props.class)) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
}));
const __VLS_2 = __VLS_1({
    dataSlot: "disclosure",
    ...{ class: (__VLS_ctx.cn('disclosure', props.class)) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_5 = {}.AccordionHeader;
/** @type {[typeof __VLS_components.AccordionHeader, typeof __VLS_components.AccordionHeader, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    ...{ class: "accordion__heading" },
    as: "div",
}));
const __VLS_7 = __VLS_6({
    ...{ class: "accordion__heading" },
    as: "div",
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
__VLS_8.slots.default;
const __VLS_9 = {}.AccordionTrigger;
/** @type {[typeof __VLS_components.AccordionTrigger, typeof __VLS_components.AccordionTrigger, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    dataSlot: "disclosure-trigger",
    ...{ class: "disclosure__trigger" },
}));
const __VLS_11 = __VLS_10({
    dataSlot: "disclosure-trigger",
    ...{ class: "disclosure__trigger" },
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
var __VLS_13 = {};
var __VLS_15 = {};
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
var __VLS_12;
var __VLS_8;
const __VLS_17 = {}.AccordionContent;
/** @type {[typeof __VLS_components.AccordionContent, typeof __VLS_components.AccordionContent, ]} */ ;
// @ts-ignore
const __VLS_18 = __VLS_asFunctionalComponent(__VLS_17, new __VLS_17({
    dataSlot: "disclosure-content",
    ...{ class: "disclosure__content" },
}));
const __VLS_19 = __VLS_18({
    dataSlot: "disclosure-content",
    ...{ class: "disclosure__content" },
}, ...__VLS_functionalComponentArgsRest(__VLS_18));
__VLS_20.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "disclosure__body" },
});
var __VLS_21 = {};
var __VLS_20;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['accordion__heading']} */ ;
/** @type {__VLS_StyleScopedClasses['disclosure__trigger']} */ ;
/** @type {__VLS_StyleScopedClasses['disclosure__indicator']} */ ;
/** @type {__VLS_StyleScopedClasses['disclosure__content']} */ ;
/** @type {__VLS_StyleScopedClasses['disclosure__body']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13, __VLS_16 = __VLS_15, __VLS_22 = __VLS_21;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AccordionItem: AccordionItem,
            AccordionHeader: AccordionHeader,
            AccordionTrigger: AccordionTrigger,
            AccordionContent: AccordionContent,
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
