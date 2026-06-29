import { computed } from 'vue';
import { buttonVariants } from './button.styles';
import Spinner from '../spinner/Spinner.vue';
// inheritAttrs:false so fallthrough attrs (incl. handlers/ref injected by reka-ui
// `as-child` triggers) are applied exactly once via the explicit v-bind="$attrs".
defineOptions({ inheritAttrs: false });
const props = withDefaults(defineProps(), {
    as: 'button',
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    isIconOnly: false,
    disabled: false,
    loading: false,
});
const emit = defineEmits();
const classes = computed(() => buttonVariants({
    variant: props.variant,
    size: props.size,
    fullWidth: props.fullWidth,
    isIconOnly: props.isIconOnly,
    class: props.class,
}));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    as: 'button',
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    isIconOnly: false,
    disabled: false,
    loading: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = ((__VLS_ctx.as));
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onClick': {} },
    ...{ class: (__VLS_ctx.classes) },
    disabled: ((__VLS_ctx.disabled || __VLS_ctx.loading) || undefined),
    'aria-disabled': ((__VLS_ctx.disabled || __VLS_ctx.loading) || undefined),
    dataPending: (__VLS_ctx.loading || undefined),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onClick': {} },
    ...{ class: (__VLS_ctx.classes) },
    disabled: ((__VLS_ctx.disabled || __VLS_ctx.loading) || undefined),
    'aria-disabled': ((__VLS_ctx.disabled || __VLS_ctx.loading) || undefined),
    dataPending: (__VLS_ctx.loading || undefined),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    onClick: (...[$event]) => {
        !__VLS_ctx.disabled && !__VLS_ctx.loading && __VLS_ctx.emit('click', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
if (!__VLS_ctx.loading) {
    var __VLS_9 = {};
}
if (__VLS_ctx.loading) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        'data-slot': "spinner",
    });
    /** @type {[typeof Spinner, ]} */ ;
    // @ts-ignore
    const __VLS_11 = __VLS_asFunctionalComponent(Spinner, new Spinner({
        size: "sm",
        color: "current",
    }));
    const __VLS_12 = __VLS_11({
        size: "sm",
        color: "current",
    }, ...__VLS_functionalComponentArgsRest(__VLS_11));
}
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            Spinner: Spinner,
            emit: emit,
            classes: classes,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
