import { cn } from '@heroui-vue/core';
import { computed } from 'vue';
import { colorSliderVariants } from './color-slider.styles';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const slots = colorSliderVariants();
const outputClass = computed(() => cn(slots.output(), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.output, __VLS_intrinsicElements.output)({
    ...{ class: (__VLS_ctx.outputClass) },
    'data-slot': "color-slider-output",
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            outputClass: outputClass,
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
