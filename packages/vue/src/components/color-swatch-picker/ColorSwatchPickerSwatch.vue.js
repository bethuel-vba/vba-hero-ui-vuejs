import { ColorSwatchPickerItemSwatch } from 'reka-ui';
import { computed, inject } from 'vue';
import { cn } from '@heroui-vue/core';
import { COLOR_SWATCH_PICKER_SLOTS } from './context';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const slots = inject(COLOR_SWATCH_PICKER_SLOTS);
const swatchClass = computed(() => cn(slots?.value.swatch(), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ColorSwatchPickerItemSwatch;
/** @type {[typeof __VLS_components.ColorSwatchPickerItemSwatch, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.swatchClass) },
    dataSlot: "color-swatch-picker-swatch",
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.swatchClass) },
    dataSlot: "color-swatch-picker-swatch",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
var __VLS_3;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ColorSwatchPickerItemSwatch: ColorSwatchPickerItemSwatch,
            swatchClass: swatchClass,
        };
    },
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
