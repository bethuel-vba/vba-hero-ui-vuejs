import { PopoverPortal, PopoverContent } from 'reka-ui';
import { computed } from 'vue';
import { colorPickerVariants } from './color-picker.styles';
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps(), { side: 'bottom', align: 'start', sideOffset: 4 });
const slots = colorPickerVariants();
const popoverClass = computed(() => slots.popover({ class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ side: 'bottom', align: 'start', sideOffset: 4 });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.PopoverPortal;
/** @type {[typeof __VLS_components.PopoverPortal, typeof __VLS_components.PopoverPortal, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({}));
const __VLS_2 = __VLS_1({}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
const __VLS_5 = {}.PopoverContent;
/** @type {[typeof __VLS_components.PopoverContent, typeof __VLS_components.PopoverContent, ]} */ ;
// @ts-ignore
const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
    ...{ class: (__VLS_ctx.popoverClass) },
    dataSlot: "color-picker-popover",
    side: (__VLS_ctx.side),
    align: (__VLS_ctx.align),
    sideOffset: (__VLS_ctx.sideOffset),
}));
const __VLS_7 = __VLS_6({
    ...{ class: (__VLS_ctx.popoverClass) },
    dataSlot: "color-picker-popover",
    side: (__VLS_ctx.side),
    align: (__VLS_ctx.align),
    sideOffset: (__VLS_ctx.sideOffset),
}, ...__VLS_functionalComponentArgsRest(__VLS_6));
__VLS_8.slots.default;
var __VLS_9 = {};
var __VLS_8;
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            PopoverPortal: PopoverPortal,
            PopoverContent: PopoverContent,
            popoverClass: popoverClass,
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
