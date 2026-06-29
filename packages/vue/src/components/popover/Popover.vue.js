import { PopoverRoot, PopoverTrigger, PopoverPortal, PopoverContent, PopoverArrow } from 'reka-ui';
import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    side: 'bottom',
    align: 'center',
    sideOffset: 4,
    showArrow: false,
});
const emit = defineEmits();
const contentClass = computed(() => cn('popover', props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    side: 'bottom',
    align: 'center',
    sideOffset: 4,
    showArrow: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.PopoverRoot;
/** @type {[typeof __VLS_components.PopoverRoot, typeof __VLS_components.PopoverRoot, ]} */ ;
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
const __VLS_9 = {}.PopoverTrigger;
/** @type {[typeof __VLS_components.PopoverTrigger, typeof __VLS_components.PopoverTrigger, ]} */ ;
// @ts-ignore
const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
    ...{ class: (__VLS_ctx.triggerClass) },
    dataSlot: "popover-trigger",
}));
const __VLS_11 = __VLS_10({
    ...{ class: (__VLS_ctx.triggerClass) },
    dataSlot: "popover-trigger",
}, ...__VLS_functionalComponentArgsRest(__VLS_10));
__VLS_12.slots.default;
var __VLS_13 = {};
var __VLS_12;
const __VLS_15 = {}.PopoverPortal;
/** @type {[typeof __VLS_components.PopoverPortal, typeof __VLS_components.PopoverPortal, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({}));
const __VLS_17 = __VLS_16({}, ...__VLS_functionalComponentArgsRest(__VLS_16));
__VLS_18.slots.default;
const __VLS_19 = {}.PopoverContent;
/** @type {[typeof __VLS_components.PopoverContent, typeof __VLS_components.PopoverContent, ]} */ ;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    ...{ class: (__VLS_ctx.contentClass) },
    dataSlot: "popover-content",
    side: (props.side),
    align: (props.align),
    sideOffset: (props.sideOffset),
}));
const __VLS_21 = __VLS_20({
    ...{ class: (__VLS_ctx.contentClass) },
    dataSlot: "popover-content",
    side: (props.side),
    align: (props.align),
    sideOffset: (props.sideOffset),
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
__VLS_22.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "popover__dialog" },
    'data-slot': "popover-dialog",
});
var __VLS_23 = {};
if (__VLS_ctx.showArrow) {
    const __VLS_25 = {}.PopoverArrow;
    /** @type {[typeof __VLS_components.PopoverArrow, typeof __VLS_components.PopoverArrow, ]} */ ;
    // @ts-ignore
    const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
        asChild: true,
    }));
    const __VLS_27 = __VLS_26({
        asChild: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_26));
    __VLS_28.slots.default;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
        'data-slot': "popover-overlay-arrow",
        fill: "none",
        height: "12",
        viewBox: "0 0 12 12",
        width: "12",
        xmlns: "http://www.w3.org/2000/svg",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
        d: "M0 0C5.48483 8 6.5 8 12 0Z",
    });
    var __VLS_28;
}
var __VLS_22;
var __VLS_18;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['popover__dialog']} */ ;
// @ts-ignore
var __VLS_14 = __VLS_13, __VLS_24 = __VLS_23;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            PopoverRoot: PopoverRoot,
            PopoverTrigger: PopoverTrigger,
            PopoverPortal: PopoverPortal,
            PopoverContent: PopoverContent,
            PopoverArrow: PopoverArrow,
            emit: emit,
            contentClass: contentClass,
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
