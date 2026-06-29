import { ColorSwatchPickerItem as RekaColorSwatchPickerItem } from 'reka-ui';
import { computed, inject } from 'vue';
import { cn } from '@heroui-vue/core';
import { COLOR_SWATCH_PICKER_SLOTS } from './context';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const slots = inject(COLOR_SWATCH_PICKER_SLOTS);
const itemClass = computed(() => cn(slots?.value.item(), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RekaColorSwatchPickerItem;
/** @type {[typeof __VLS_components.RekaColorSwatchPickerItem, typeof __VLS_components.RekaColorSwatchPickerItem, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    ...{ class: (__VLS_ctx.itemClass) },
    dataSlot: "color-swatch-picker-item",
    ...{ style: ({ '--color-swatch-current': __VLS_ctx.value }) },
}));
const __VLS_2 = __VLS_1({
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    ...{ class: (__VLS_ctx.itemClass) },
    dataSlot: "color-swatch-picker-item",
    ...{ style: ({ '--color-swatch-current': __VLS_ctx.value }) },
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
var __VLS_3;
// @ts-ignore
var __VLS_6 = __VLS_5;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            RekaColorSwatchPickerItem: RekaColorSwatchPickerItem,
            itemClass: itemClass,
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
