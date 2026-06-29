import { CollapsibleContent } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.CollapsibleContent;
/** @type {[typeof __VLS_components.CollapsibleContent, typeof __VLS_components.CollapsibleContent, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    dataSlot: "disclosure-content",
    ...{ class: (__VLS_ctx.cn('disclosure__content', props.class)) },
}));
const __VLS_2 = __VLS_1({
    dataSlot: "disclosure-content",
    ...{ class: (__VLS_ctx.cn('disclosure__content', props.class)) },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "disclosure__body" },
});
var __VLS_5 = {};
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['disclosure__body']} */ ;
// @ts-ignore
var __VLS_6 = __VLS_5;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            CollapsibleContent: CollapsibleContent,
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
