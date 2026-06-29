import { computed, inject } from 'vue';
import { cn } from '@heroui-vue/core';
import { COLOR_INPUT_GROUP_SLOTS } from './context';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const slots = inject(COLOR_INPUT_GROUP_SLOTS);
const prefixClass = computed(() => cn(slots?.value.prefix(), props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.prefixClass) },
    'data-slot': "color-input-group-prefix",
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            prefixClass: prefixClass,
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
