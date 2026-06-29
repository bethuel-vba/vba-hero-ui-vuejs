import { DialogRoot, DialogPortal, DialogOverlay, DialogContent } from 'reka-ui';
import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    open: false,
    size: 'md',
    placement: 'auto',
    backdrop: 'opaque',
    scrollBehavior: 'inside',
});
const emit = defineEmits();
const backdropClass = computed(() => `modal__backdrop modal__backdrop--${props.backdrop}`);
const containerClass = computed(() => ['modal__container', props.scrollBehavior === 'outside' ? 'modal__container--scroll-outside' : ''].filter(Boolean).join(' '));
const dialogClass = computed(() => `modal__dialog modal__dialog--${props.size} modal__dialog--scroll-${props.scrollBehavior}`);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    open: false,
    size: 'md',
    placement: 'auto',
    backdrop: 'opaque',
    scrollBehavior: 'inside',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.DialogRoot;
/** @type {[typeof __VLS_components.DialogRoot, typeof __VLS_components.DialogRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:open': {} },
    open: (__VLS_ctx.open),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:open': {} },
    open: (__VLS_ctx.open),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:open': (...[$event]) => {
        __VLS_ctx.emit('update:open', $event);
    }
};
var __VLS_8 = {};
__VLS_3.slots.default;
var __VLS_9 = {};
const __VLS_11 = {}.DialogPortal;
/** @type {[typeof __VLS_components.DialogPortal, typeof __VLS_components.DialogPortal, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({}));
const __VLS_13 = __VLS_12({}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
const __VLS_15 = {}.DialogOverlay;
/** @type {[typeof __VLS_components.DialogOverlay, typeof __VLS_components.DialogOverlay, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    ...{ 'onClick': {} },
    ...{ class: (__VLS_ctx.backdropClass) },
    dataSlot: "modal-backdrop",
}));
const __VLS_17 = __VLS_16({
    ...{ 'onClick': {} },
    ...{ class: (__VLS_ctx.backdropClass) },
    dataSlot: "modal-backdrop",
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
let __VLS_19;
let __VLS_20;
let __VLS_21;
const __VLS_22 = {
    onClick: (...[$event]) => {
        __VLS_ctx.emit('update:open', false);
    }
};
__VLS_18.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.containerClass) },
    'data-slot': "modal-container",
    'data-placement': (__VLS_ctx.placement),
});
const __VLS_23 = {}.DialogContent;
/** @type {[typeof __VLS_components.DialogContent, typeof __VLS_components.DialogContent, ]} */ ;
// @ts-ignore
const __VLS_24 = __VLS_asFunctionalComponent(__VLS_23, new __VLS_23({
    ...{ 'onEscapeKeyDown': {} },
    ...{ class: (__VLS_ctx.dialogClass) },
    dataSlot: "modal-dialog",
    dataPlacement: (__VLS_ctx.placement),
}));
const __VLS_25 = __VLS_24({
    ...{ 'onEscapeKeyDown': {} },
    ...{ class: (__VLS_ctx.dialogClass) },
    dataSlot: "modal-dialog",
    dataPlacement: (__VLS_ctx.placement),
}, ...__VLS_functionalComponentArgsRest(__VLS_24));
let __VLS_27;
let __VLS_28;
let __VLS_29;
const __VLS_30 = {
    onEscapeKeyDown: (...[$event]) => {
        __VLS_ctx.emit('update:open', false);
    }
};
__VLS_26.slots.default;
var __VLS_31 = {};
var __VLS_26;
var __VLS_18;
var __VLS_14;
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9, __VLS_32 = __VLS_31;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            DialogRoot: DialogRoot,
            DialogPortal: DialogPortal,
            DialogOverlay: DialogOverlay,
            DialogContent: DialogContent,
            emit: emit,
            backdropClass: backdropClass,
            containerClass: containerClass,
            dialogClass: dialogClass,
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
