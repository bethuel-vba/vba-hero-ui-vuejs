import { AlertDialogRoot, AlertDialogPortal, AlertDialogOverlay, AlertDialogContent } from 'reka-ui';
import { computed } from 'vue';
const props = withDefaults(defineProps(), {
    size: 'md',
    placement: 'auto',
    backdrop: 'opaque',
});
const emit = defineEmits();
const backdropClass = computed(() => `alert-dialog__backdrop alert-dialog__backdrop--${props.backdrop}`);
const dialogClass = computed(() => `alert-dialog__dialog alert-dialog__dialog--${props.size}`);
// Omit undefined open/defaultOpen so reka's AlertDialogRoot never receives `open: undefined`
// (binding undefined silently prevents the overlay from ever opening).
const rootProps = computed(() => {
    const p = {};
    if (props.open !== undefined)
        p.open = props.open;
    if (props.defaultOpen !== undefined)
        p.defaultOpen = props.defaultOpen;
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    size: 'md',
    placement: 'auto',
    backdrop: 'opaque',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.AlertDialogRoot;
/** @type {[typeof __VLS_components.AlertDialogRoot, typeof __VLS_components.AlertDialogRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:open': {} },
    ...(__VLS_ctx.rootProps),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:open': {} },
    ...(__VLS_ctx.rootProps),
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
const __VLS_11 = {}.AlertDialogPortal;
/** @type {[typeof __VLS_components.AlertDialogPortal, typeof __VLS_components.AlertDialogPortal, ]} */ ;
// @ts-ignore
const __VLS_12 = __VLS_asFunctionalComponent(__VLS_11, new __VLS_11({}));
const __VLS_13 = __VLS_12({}, ...__VLS_functionalComponentArgsRest(__VLS_12));
__VLS_14.slots.default;
const __VLS_15 = {}.AlertDialogOverlay;
/** @type {[typeof __VLS_components.AlertDialogOverlay, typeof __VLS_components.AlertDialogOverlay, ]} */ ;
// @ts-ignore
const __VLS_16 = __VLS_asFunctionalComponent(__VLS_15, new __VLS_15({
    dataSlot: "alert-dialog-backdrop",
    ...{ class: (__VLS_ctx.backdropClass) },
}));
const __VLS_17 = __VLS_16({
    dataSlot: "alert-dialog-backdrop",
    ...{ class: (__VLS_ctx.backdropClass) },
}, ...__VLS_functionalComponentArgsRest(__VLS_16));
__VLS_18.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: "alert-dialog__container" },
    'data-placement': (__VLS_ctx.placement),
});
const __VLS_19 = {}.AlertDialogContent;
/** @type {[typeof __VLS_components.AlertDialogContent, typeof __VLS_components.AlertDialogContent, ]} */ ;
// @ts-ignore
const __VLS_20 = __VLS_asFunctionalComponent(__VLS_19, new __VLS_19({
    dataSlot: "alert-dialog-dialog",
    ...{ class: (__VLS_ctx.dialogClass) },
    dataPlacement: (__VLS_ctx.placement),
}));
const __VLS_21 = __VLS_20({
    dataSlot: "alert-dialog-dialog",
    ...{ class: (__VLS_ctx.dialogClass) },
    dataPlacement: (__VLS_ctx.placement),
}, ...__VLS_functionalComponentArgsRest(__VLS_20));
__VLS_22.slots.default;
var __VLS_23 = {};
var __VLS_22;
var __VLS_18;
var __VLS_14;
var __VLS_3;
/** @type {__VLS_StyleScopedClasses['alert-dialog__container']} */ ;
// @ts-ignore
var __VLS_10 = __VLS_9, __VLS_24 = __VLS_23;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            AlertDialogRoot: AlertDialogRoot,
            AlertDialogPortal: AlertDialogPortal,
            AlertDialogOverlay: AlertDialogOverlay,
            AlertDialogContent: AlertDialogContent,
            emit: emit,
            backdropClass: backdropClass,
            dialogClass: dialogClass,
            rootProps: rootProps,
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
