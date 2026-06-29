const props = withDefaults(defineProps(), { separator: '/', items: () => [] });
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ separator: '/', items: () => [] });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.nav, __VLS_intrinsicElements.nav)({
    ...{ class: (['breadcrumbs', props.class]) },
    'aria-label': "Breadcrumb",
});
var __VLS_0 = {};
__VLS_asFunctionalElement(__VLS_intrinsicElements.ol, __VLS_intrinsicElements.ol)({
    ...{ class: "contents" },
});
for (const [item, i] of __VLS_getVForSourceType((__VLS_ctx.items))) {
    __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
        key: (i),
        ...{ class: "breadcrumbs__item" },
    });
    if (item.href && !item.current) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.a, __VLS_intrinsicElements.a)({
            href: (item.href),
            ...{ class: "breadcrumbs__link" },
        });
        (item.label);
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "breadcrumbs__link" },
            'data-current': (item.current ? 'true' : undefined),
            'aria-current': (item.current ? 'page' : undefined),
        });
        (item.label);
    }
    if (i < __VLS_ctx.items.length - 1) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "breadcrumbs__separator" },
            'aria-hidden': "true",
        });
        (__VLS_ctx.separator);
    }
}
/** @type {__VLS_StyleScopedClasses['contents']} */ ;
/** @type {__VLS_StyleScopedClasses['breadcrumbs__item']} */ ;
/** @type {__VLS_StyleScopedClasses['breadcrumbs__link']} */ ;
/** @type {__VLS_StyleScopedClasses['breadcrumbs__link']} */ ;
/** @type {__VLS_StyleScopedClasses['breadcrumbs__separator']} */ ;
// @ts-ignore
var __VLS_1 = __VLS_0;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {};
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
