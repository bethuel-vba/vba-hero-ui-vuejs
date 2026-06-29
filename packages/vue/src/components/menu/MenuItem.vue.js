import { ListboxItem, ListboxItemIndicator } from 'reka-ui';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    variant: 'default',
    indicator: 'checkmark',
    selectable: false,
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    variant: 'default',
    indicator: 'checkmark',
    selectable: false,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.ListboxItem;
/** @type {[typeof __VLS_components.ListboxItem, typeof __VLS_components.ListboxItem, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    dataSlot: "menu-item",
    ...{ class: (__VLS_ctx.cn('menu-item', `menu-item--${__VLS_ctx.variant}`, props.class)) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    dataDanger: (__VLS_ctx.variant === 'danger' || undefined),
}));
const __VLS_2 = __VLS_1({
    dataSlot: "menu-item",
    ...{ class: (__VLS_ctx.cn('menu-item', `menu-item--${__VLS_ctx.variant}`, props.class)) },
    value: (__VLS_ctx.value),
    disabled: (__VLS_ctx.disabled),
    dataDanger: (__VLS_ctx.variant === 'danger' || undefined),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
if (__VLS_ctx.selectable) {
    const __VLS_5 = {}.ListboxItemIndicator;
    /** @type {[typeof __VLS_components.ListboxItemIndicator, typeof __VLS_components.ListboxItemIndicator, ]} */ ;
    // @ts-ignore
    const __VLS_6 = __VLS_asFunctionalComponent(__VLS_5, new __VLS_5({
        dataSlot: "menu-item-indicator",
        ...{ class: "menu-item__indicator" },
    }));
    const __VLS_7 = __VLS_6({
        dataSlot: "menu-item-indicator",
        ...{ class: "menu-item__indicator" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_6));
    __VLS_8.slots.default;
    var __VLS_9 = {};
    if (__VLS_ctx.indicator === 'checkmark') {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
            'data-slot': "menu-item-indicator--checkmark",
            viewBox: "0 0 16 16",
            fill: "none",
            stroke: "currentColor",
            'stroke-width': "2",
            'stroke-linecap': "round",
            'stroke-linejoin': "round",
            'aria-hidden': "true",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.polyline)({
            points: "1 9 7 14 15 4",
        });
    }
    else {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
            'data-slot': "menu-item-indicator--dot",
            viewBox: "0 0 16 16",
            fill: "currentColor",
            'aria-hidden': "true",
        });
        __VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
            d: "M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14",
        });
    }
    var __VLS_8;
}
__VLS_asFunctionalElement(__VLS_intrinsicElements.span, __VLS_intrinsicElements.span)({
    'data-slot': "label",
});
var __VLS_11 = {};
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['menu-item__indicator']} */ ;
// @ts-ignore
var __VLS_10 = __VLS_9, __VLS_12 = __VLS_11;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            ListboxItem: ListboxItem,
            ListboxItemIndicator: ListboxItemIndicator,
            cn: cn,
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
