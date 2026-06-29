import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = defineProps();
const classes = computed(() => cn('fieldset', props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.fieldset, __VLS_intrinsicElements.fieldset)({
    ...{ class: (__VLS_ctx.classes) },
    disabled: (__VLS_ctx.disabled),
    'data-disabled': (__VLS_ctx.disabled || undefined),
    'data-slot': "fieldset",
});
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            classes: classes,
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
