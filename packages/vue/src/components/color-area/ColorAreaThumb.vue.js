import { ColorAreaThumb as RekaColorAreaThumb } from 'reka-ui';
import { computed, inject } from 'vue';
import { cn } from '@heroui-vue/core';
import { COLOR_AREA_THUMB_COLOR } from './context';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const thumbColor = inject(COLOR_AREA_THUMB_COLOR);
const thumbStyle = computed(() => ({ '--color-area-thumb-color': thumbColor?.value }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RekaColorAreaThumb;
/** @type {[typeof __VLS_components.RekaColorAreaThumb, typeof __VLS_components.RekaColorAreaThumb, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.cn('color-area__thumb', props.class)) },
    dataSlot: "color-area-thumb",
    ...{ style: (__VLS_ctx.thumbStyle) },
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.cn('color-area__thumb', props.class)) },
    dataSlot: "color-area-thumb",
    ...{ style: (__VLS_ctx.thumbStyle) },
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
            RekaColorAreaThumb: RekaColorAreaThumb,
            cn: cn,
            thumbStyle: thumbStyle,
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
