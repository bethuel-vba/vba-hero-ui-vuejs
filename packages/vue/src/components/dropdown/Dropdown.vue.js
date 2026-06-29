import { DropdownMenuRoot, DropdownMenuTrigger, DropdownMenuPortal, DropdownMenuContent } from 'reka-ui';
const props = withDefaults(defineProps(), { side: 'bottom', align: 'start' });
const emit = defineEmits();
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ side: 'bottom', align: 'start' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.DropdownMenuRoot;
/** @type {[typeof __VLS_components.DropdownMenuRoot, typeof __VLS_components.DropdownMenuRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:open': {} },
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:open': {} },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:open': (...[$event]) => {
        __VLS_ctx.emit('update:open', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
const __VLS_9 = {}.DropdownMenuTrigger;
/** @type {[typeof __VLS_components.DropdownMenuTrigger, typeof __VLS_components.DropdownMenuTrigger, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    ...{ class: (__VLS_ctx.triggerClass) },
    dataSlot: "dropdown-trigger",
}));
const __VLS_11 = __VLS_10({
    ...{ class: (__VLS_ctx.triggerClass) },
    dataSlot: "dropdown-trigger",
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
var __VLS_13 = {};
var __VLS_12;
const __VLS_15 = {}.DropdownMenuPortal;
/** @type {[typeof __VLS_components.DropdownMenuPortal, typeof __VLS_components.DropdownMenuPortal, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({}));
const __VLS_17 = __VLS_16({}, ...__VLS_functionalComponentArgsRest(__VLS_16));
__VLS_18.slots.default;
const __VLS_19 = {}.DropdownMenuContent;
/** @type {[typeof __VLS_components.DropdownMenuContent, typeof __VLS_components.DropdownMenuContent, ]} */ ;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    ...{ class: "dropdown__popover" },
    dataSlot: "dropdown-popover",
    side: (props.side),
    align: (props.align),
    sideOffset: (4),
}));
const __VLS_21 = __VLS_20({
    ...{ class: "dropdown__popover" },
    dataSlot: "dropdown-popover",
    side: (props.side),
    align: (props.align),
    sideOffset: (4),
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
__VLS_22.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "dropdown__menu" },
    'data-slot': "dropdown-menu",
});
var __VLS_23 = {};
var __VLS_22;
var __VLS_18;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['dropdown__popover']} */ ;
/** @type {__VLS_StyleScopedClasses['dropdown__menu']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13, __VLS_24 = __VLS_23;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            DropdownMenuRoot: DropdownMenuRoot,
            DropdownMenuTrigger: DropdownMenuTrigger,
            DropdownMenuPortal: DropdownMenuPortal,
            DropdownMenuContent: DropdownMenuContent,
            emit: emit,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
