import { ListboxGroup, ListboxGroupLabel } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ListboxGroup;
/** @type {[typeof __VLS_components.ListboxGroup, typeof __VLS_components.ListboxGroup, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    dataSlot: "list-box-section",
    ...{ class: (__VLS_ctx.cn('list-box-section', props.class)) },
}));
const __VLS_2 = __VLS_1({
    dataSlot: "list-box-section",
    ...{ class: (__VLS_ctx.cn('list-box-section', props.class)) },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
if (__VLS_ctx.label || __VLS_ctx.$slots.label) {
    const __VLS_5 = {}.ListboxGroupLabel;
    /** @type {[typeof __VLS_components.ListboxGroupLabel, typeof __VLS_components.ListboxGroupLabel, ]} */ ;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
        ...{ class: "header" },
        dataSlot: "header",
    }));
    const __VLS_7 = __VLS_6({
        ...{ class: "header" },
        dataSlot: "header",
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    __VLS_8.slots.default;
    var __VLS_9 = {};
    (__VLS_ctx.label);
    var __VLS_8;
}
var __VLS_11 = {};
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['header']} */ ;
// @ts-ignore
var __VLS_10 = __VLS_9, __VLS_12 = __VLS_11;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ListboxGroup: ListboxGroup,
            ListboxGroupLabel: ListboxGroupLabel,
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
