import { computed } from 'vue';
const orientationClass = {
    horizontal: 'separator--horizontal',
    vertical: 'separator--vertical',
};
const variantClass = {
    default: 'separator--default',
    secondary: 'separator--secondary',
    tertiary: 'separator--tertiary',
};
const props = withDefaults(defineProps(), {
    orientation: 'horizontal',
    variant: 'default',
    decorative: true,
});
const classes = computed(() => ['separator', orientationClass[props.orientation], variantClass[props.variant], props.class]
    .filter(Boolean)
    .join(' '));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    orientation: 'horizontal',
    variant: 'default',
    decorative: true,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.classes) },
    'data-slot': "separator",
    role: (__VLS_ctx.decorative ? 'none' : 'separator'),
    'aria-orientation': (__VLS_ctx.decorative ? undefined : __VLS_ctx.orientation),
    'data-orientation': (__VLS_ctx.orientation),
});
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            classes: classes,
        };
    },
    __typeProps: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
