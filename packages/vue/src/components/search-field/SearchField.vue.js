import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    disabled: false,
    readonly: false,
    fullWidth: false,
    variant: 'primary',
});
const emit = defineEmits();
const rootClass = computed(() => cn('search-field', props.variant === 'secondary' ? 'search-field--secondary' : 'search-field--primary', props.fullWidth && 'search-field--full-width', props.class));
const groupClass = computed(() => cn('search-field__group', props.fullWidth && 'search-field__group--full-width'));
const isEmpty = computed(() => !props.modelValue);
function onInput(e) {
    emit('update:modelValue', e.target.value);
}
function clear() {
    emit('update:modelValue', '');
    emit('clear');
}
function onKeydown(e) {
    if (e.key === 'Enter')
        emit('submit', props.modelValue ?? '');
}
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    disabled: false,
    readonly: false,
    fullWidth: false,
    variant: 'primary',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.rootClass) },
    'data-slot': "search-field",
    role: "search",
    'data-empty': (__VLS_ctx.isEmpty || undefined),
    'data-disabled': (__VLS_ctx.disabled || undefined),
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (__VLS_ctx.groupClass) },
    'data-slot': "search-field-group",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    ...{ class: "search-field__search-icon" },
    'data-slot': "search-field-search-icon",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "1.5",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.circle)({
    cx: "7",
    cy: "7",
    r: "4.5",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    d: "m11 11 3 3",
    'stroke-linecap': "round",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.input)({
    ...{ onInput: (__VLS_ctx.onInput) },
    ...{ onKeydown: (__VLS_ctx.onKeydown) },
    type: "search",
    ...{ class: "search-field__input" },
    'data-slot': "search-field-input",
    value: (__VLS_ctx.modelValue),
    placeholder: (__VLS_ctx.placeholder),
    disabled: (__VLS_ctx.disabled),
    readonly: (__VLS_ctx.readonly),
    name: (__VLS_ctx.name),
    id: (__VLS_ctx.id),
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.button, __VLS_intrinsicElements.button)({
    ...{ onClick: (__VLS_ctx.clear) },
    type: "button",
    slot: "clear",
    ...{ class: "search-field__clear-button close-button close-button--default" },
    'data-slot': "search-field-clear-button",
    'aria-label': "Clear search",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.svg, __VLS_intrinsicElements.svg)({
    'data-slot': "close-button-icon",
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    'stroke-width': "1.5",
    'aria-hidden': "true",
});
__VLS_asFunctionalElement(__VLS_intrinsicElements.path)({
    d: "m4 4 8 8M12 4l-8 8",
    'stroke-linecap': "round",
});
/** @type {__VLS_StyleScopedClasses['search-field__search-icon']} */ ;
/** @type {__VLS_StyleScopedClasses['search-field__input']} */ ;
/** @type {__VLS_StyleScopedClasses['search-field__clear-button']} */ ;
/** @type {__VLS_StyleScopedClasses['close-button']} */ ;
/** @type {__VLS_StyleScopedClasses['close-button--default']} */ ;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            rootClass: rootClass,
            groupClass: groupClass,
            isEmpty: isEmpty,
            onInput: onInput,
            clear: clear,
            onKeydown: onKeydown,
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
