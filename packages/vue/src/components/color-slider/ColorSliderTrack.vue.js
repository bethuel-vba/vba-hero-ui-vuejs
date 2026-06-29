import { ColorSliderTrack as RekaColorSliderTrack } from 'reka-ui';
import { cn } from '@heroui-vue/core';
import { computed } from 'vue';
import { colorSliderVariants } from './color-slider.styles';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const slots = colorSliderVariants();
const trackClass = computed(() => cn(slots.track(), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RekaColorSliderTrack;
/** @type {[typeof __VLS_components.RekaColorSliderTrack, typeof __VLS_components.RekaColorSliderTrack, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.trackClass) },
    dataSlot: "color-slider-track",
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.trackClass) },
    dataSlot: "color-slider-track",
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
            RekaColorSliderTrack: RekaColorSliderTrack,
            trackClass: trackClass,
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
