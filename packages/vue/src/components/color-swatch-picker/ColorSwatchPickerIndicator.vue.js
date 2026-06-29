import { ColorSwatchPickerItemIndicator } from 'reka-ui';
import { computed, inject } from 'vue';
import { cn } from '@heroui-vue/core';
import { COLOR_SWATCH_PICKER_SLOTS } from './context';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const slots = inject(COLOR_SWATCH_PICKER_SLOTS);
const indicatorClass = computed(() => cn(slots?.value.indicator(), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ColorSwatchPickerItemIndicator;
/** @type {[typeof __VLS_components.ColorSwatchPickerItemIndicator, typeof __VLS_components.ColorSwatchPickerItemIndicator, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    as: "span",
    ...{ class: (__VLS_ctx.indicatorClass) },
    dataSlot: "color-swatch-picker-indicator",
    'aria-hidden': "true",
}));
const __VLS_2 = __VLS_1({
    as: "span",
    ...{ class: (__VLS_ctx.indicatorClass) },
    dataSlot: "color-swatch-picker-indicator",
    'aria-hidden': "true",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    'aria-hidden': "true",
    'data-slot': "color-swatch-picker-checkmark",
    fill: "none",
    role: "presentation",
    stroke: "currentColor",
    'stroke-linecap': "round",
    'stroke-linejoin': "round",
    'stroke-width': "1.5",
    viewBox: "0 0 12 12",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.polyline)({
    points: "2.5 6 5 8.5 9.5 3",
});
var __VLS_3;
// @ts-ignore
var __VLS_6 = __VLS_5;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ColorSwatchPickerItemIndicator: ColorSwatchPickerItemIndicator,
            indicatorClass: indicatorClass,
        };
    },
    __typeProps: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
