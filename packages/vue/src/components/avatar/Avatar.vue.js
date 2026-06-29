import { ref, computed } from 'vue';
import { avatarVariants } from './avatar.styles';
const props = withDefaults(defineProps(), {
    size: 'md',
    variant: 'default',
    color: 'default',
});
const imgError = ref(false);
const fallbackColorClass = computed(() => `avatar__fallback avatar__fallback--${props.color}`);
const rootClass = computed(() => avatarVariants({ size: props.size, variant: props.variant, class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    size: 'md',
    variant: 'default',
    color: 'default',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    ...{ class: (__VLS_ctx.rootClass) },
});
if (__VLS_ctx.src && !__VLS_ctx.imgError) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.img)({
        ...{ onError: (...[$event]) => {
                if (!(__VLS_ctx.src && !__VLS_ctx.imgError))
                    return;
                __VLS_ctx.imgError = true;
            } },
        src: (__VLS_ctx.src),
        alt: (__VLS_ctx.alt ?? __VLS_ctx.fallback ?? ''),
        ...{ class: "avatar__image" },
    });
}
else {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
        ...{ class: (__VLS_ctx.fallbackColorClass) },
        'data-slot': "avatar-fallback",
    });
    var __VLS_0 = {};
    (__VLS_ctx.fallback?.slice(0, 2)?.toUpperCase());
}
/** @type {__VLS_StyleScopedClasses['avatar__image']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            imgError: imgError,
            fallbackColorClass: fallbackColorClass,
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
