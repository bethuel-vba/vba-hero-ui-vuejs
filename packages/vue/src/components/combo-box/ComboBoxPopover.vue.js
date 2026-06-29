import { ComboboxPortal, ComboboxContent, ComboboxViewport } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), { position: 'popper', side: 'bottom' });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ position: 'popper', side: 'bottom' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ComboboxPortal;
/** @type {[typeof __VLS_components.ComboboxPortal, typeof __VLS_components.ComboboxPortal, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_5 = {}.ComboboxContent;
/** @type {[typeof __VLS_components.ComboboxContent, typeof __VLS_components.ComboboxContent, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    dataSlot: "combo-box-popover",
    ...{ class: (__VLS_ctx.cn('combo-box__popover', props.class)) },
    position: (__VLS_ctx.position),
    align: (__VLS_ctx.align),
    side: (__VLS_ctx.side),
}));
const __VLS_7 = __VLS_6({
    dataSlot: "combo-box-popover",
    ...{ class: (__VLS_ctx.cn('combo-box__popover', props.class)) },
    position: (__VLS_ctx.position),
    align: (__VLS_ctx.align),
    side: (__VLS_ctx.side),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
__VLS_8.slots.default;
const __VLS_9 = {}.ComboboxViewport;
/** @type {[typeof __VLS_components.ComboboxViewport, typeof __VLS_components.ComboboxViewport, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    dataSlot: "list-box",
    ...{ class: "list-box" },
}));
const __VLS_11 = __VLS_10({
    dataSlot: "list-box",
    ...{ class: "list-box" },
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
var __VLS_13 = {};
var __VLS_12;
var __VLS_8;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['list-box']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ComboboxPortal: ComboboxPortal,
            ComboboxContent: ComboboxContent,
            ComboboxViewport: ComboboxViewport,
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
