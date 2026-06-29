import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    modelValue: 1,
    perPage: 10,
    siblings: 1,
    boundaries: 1,
    size: 'md',
});
const emit = defineEmits();
const totalPages = computed(() => Math.ceil(props.total / props.perPage));
const rootClass = computed(() => ['pagination', props.size !== 'md' ? `pagination--${props.size}` : '', props.class]
    .filter(Boolean)
    .join(' '));
function getPages() {
    const pages = [];
    const { modelValue: current, siblings } = props;
    const left = Math.max(2, current - siblings);
    const right = Math.min(totalPages.value - 1, current + siblings);
    pages.push(1);
    if (left > 2)
        pages.push('...');
    for (let i = left; i <= right; i++)
        pages.push(i);
    if (right < totalPages.value - 1)
        pages.push('...');
    if (totalPages.value > 1)
        pages.push(totalPages.value);
    return pages;
}
function go(page) {
    const clamped = Math.min(totalPages.value, Math.max(1, page));
    if (clamped !== props.modelValue)
        emit('update:modelValue', clamped);
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    modelValue: 1,
    perPage: 10,
    siblings: 1,
    boundaries: 1,
    size: 'md',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.nav, __VLS_intrinsicElements.nav)({
    ...{ class: (__VLS_ctx.rootClass) },
    role: "navigation",
    'aria-label': "pagination",
    'data-slot': "pagination",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.ul, __VLS_intrinsicElements.ul)({
    ...{ class: "pagination__content" },
    'data-slot': "pagination-content",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
    ...{ class: "pagination__item" },
    'data-slot': "pagination-item",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.go(__VLS_ctx.modelValue - 1);
        } },
    type: "button",
    ...{ class: "pagination__link pagination__link--nav" },
    'data-slot': "pagination-previous",
    disabled: (__VLS_ctx.modelValue === 1),
    'aria-label': "Previous page",
});
for (const [page, i] of __VLS_getVForSourceType((__VLS_ctx.getPages()))) {
    (`${page}-${i}`);
    if (page === '...') {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
            ...{ class: "pagination__item" },
            'data-slot': "pagination-item",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
            ...{ class: "pagination__ellipsis" },
            'data-slot': "pagination-ellipsis",
            'aria-hidden': "true",
        });
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
            ...{ class: "pagination__item" },
            'data-slot': "pagination-item",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
            ...{ onClick: (...[$event]) => {
                    if (!!(page === '...'))
                        return;
                    __VLS_ctx.go(page);
                } },
            type: "button",
            ...{ class: "pagination__link" },
            'data-slot': "pagination-link",
            'data-active': (page === __VLS_ctx.modelValue ? 'true' : undefined),
            'aria-current': (page === __VLS_ctx.modelValue ? 'page' : undefined),
        });
        (page);
    }
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.li, __VLS_intrinsicElements.li)({
    ...{ class: "pagination__item" },
    'data-slot': "pagination-item",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (...[$event]) => {
            __VLS_ctx.go(__VLS_ctx.modelValue + 1);
        } },
    type: "button",
    ...{ class: "pagination__link pagination__link--nav" },
    'data-slot': "pagination-next",
    disabled: (__VLS_ctx.modelValue === __VLS_ctx.totalPages),
    'aria-label': "Next page",
});
/** @type {__VLS_StyleScopedClasses['pagination__content']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__item']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__link']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__link--nav']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__item']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__ellipsis']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__item']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__link']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__item']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__link']} */ ;
/** @type {__VLS_StyleScopedClasses['pagination__link--nav']} */ ;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            totalPages: totalPages,
            rootClass: rootClass,
            getPages: getPages,
            go: go,
        };
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
