import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), { variant: 'primary', scrollable: true });
const rootClass = computed(() => cn('table-root', props.variant === 'secondary' ? 'table-root--secondary' : 'table-root--primary', props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ variant: 'primary', scrollable: true });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.rootClass) },
    'data-slot': "table",
});
if (__VLS_ctx.scrollable) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "table__scroll-container" },
        'data-slot': "table-scroll-container",
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
        ...{ class: "table__content" },
        'data-slot': "table-content",
    });
    var __VLS_0 = {};
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.table, __VLS_intrinsicElements.table)({
        ...{ class: "table__content" },
        'data-slot': "table-content",
    });
    var __VLS_2 = {};
}
/** @type {__VLS_StyleScopedClasses['table__scroll-container']} */ ;
/** @type {__VLS_StyleScopedClasses['table__content']} */ ;
/** @type {__VLS_StyleScopedClasses['table__content']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0, __VLS_3 = __VLS_2;
[__VLS_dollars.$attrs, __VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            rootClass: rootClass,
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
