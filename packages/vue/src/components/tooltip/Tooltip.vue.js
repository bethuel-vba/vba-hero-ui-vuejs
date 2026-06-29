import { TooltipRoot, TooltipTrigger, TooltipContent, TooltipPortal, TooltipProvider } from 'reka-ui';
const props = withDefaults(defineProps(), {
    side: 'top',
    align: 'center',
    delay: 400,
    disabled: false,
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    side: 'top',
    align: 'center',
    delay: 400,
    disabled: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.TooltipProvider;
/** @type {[typeof __VLS_components.TooltipProvider, typeof __VLS_components.TooltipProvider, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    delayDuration: (__VLS_ctx.delay),
}));
const __VLS_2 = __VLS_1({
    delayDuration: (__VLS_ctx.delay),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_5 = {}.TooltipRoot;
/** @type {[typeof __VLS_components.TooltipRoot, typeof __VLS_components.TooltipRoot, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    disabled: (__VLS_ctx.disabled),
}));
const __VLS_7 = __VLS_6({
    disabled: (__VLS_ctx.disabled),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
__VLS_8.slots.default;
const __VLS_9 = {}.TooltipTrigger;
/** @type {[typeof __VLS_components.TooltipTrigger, typeof __VLS_components.TooltipTrigger, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    asChild: true,
}));
const __VLS_11 = __VLS_10({
    asChild: true,
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
var __VLS_13 = {};
var __VLS_12;
const __VLS_15 = {}.TooltipPortal;
/** @type {[typeof __VLS_components.TooltipPortal, typeof __VLS_components.TooltipPortal, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({}));
const __VLS_17 = __VLS_16({}, ...__VLS_functionalComponentArgsRest(__VLS_16));
__VLS_18.slots.default;
const __VLS_19 = {}.TooltipContent;
/** @type {[typeof __VLS_components.TooltipContent, typeof __VLS_components.TooltipContent, ]} */ ;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    ...{ class: "tooltip" },
    side: (__VLS_ctx.side),
    align: (__VLS_ctx.align),
    sideOffset: (6),
}));
const __VLS_21 = __VLS_20({
    ...{ class: "tooltip" },
    side: (__VLS_ctx.side),
    align: (__VLS_ctx.align),
    sideOffset: (6),
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
__VLS_22.slots.default;
var __VLS_23 = {};
(__VLS_ctx.content);
var __VLS_22;
var __VLS_18;
var __VLS_8;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['tooltip']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13, __VLS_24 = __VLS_23;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            TooltipRoot: TooltipRoot,
            TooltipTrigger: TooltipTrigger,
            TooltipContent: TooltipContent,
            TooltipPortal: TooltipPortal,
            TooltipProvider: TooltipProvider,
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
