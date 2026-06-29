import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {
    orientation: 'vertical',
    variant: 'fade',
    size: 40,
    offset: 0,
    visibility: 'auto',
    hideScrollBar: false,
    isEnabled: true,
});
const emit = defineEmits();
const el = ref(null);
const hasScrollBefore = ref(false);
const hasScrollAfter = ref(false);
let resizeObserver = null;
let rafId = null;
const checkOverflow = () => {
    const node = el.value;
    if (!node)
        return;
    const isVertical = props.orientation === 'vertical';
    const scrollStart = isVertical ? node.scrollTop : node.scrollLeft;
    const scrollSize = isVertical ? node.scrollHeight : node.scrollWidth;
    const clientSize = isVertical ? node.clientHeight : node.clientWidth;
    const before = scrollStart > props.offset;
    const after = scrollStart + clientSize + props.offset < scrollSize;
    if (before === hasScrollBefore.value && after === hasScrollAfter.value)
        return;
    if (rafId !== null)
        cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
        rafId = null;
        hasScrollBefore.value = before;
        hasScrollAfter.value = after;
        if (before && after)
            emit('visibilityChange', 'both');
        else if (before)
            emit('visibilityChange', props.orientation === 'vertical' ? 'top' : 'left');
        else if (after)
            emit('visibilityChange', props.orientation === 'vertical' ? 'bottom' : 'right');
        else
            emit('visibilityChange', 'none');
    });
};
const teardown = () => {
    if (el.value)
        el.value.removeEventListener('scroll', checkOverflow);
    resizeObserver?.disconnect();
    resizeObserver = null;
    if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
    }
};
const setup = () => {
    teardown();
    const node = el.value;
    if (!node || !props.isEnabled || props.visibility !== 'auto')
        return;
    checkOverflow();
    node.addEventListener('scroll', checkOverflow, { passive: true });
    resizeObserver = new ResizeObserver(checkOverflow);
    resizeObserver.observe(node);
};
onMounted(setup);
onBeforeUnmount(teardown);
watch(() => [props.visibility, props.orientation, props.isEnabled], setup);
const shadow = computed(() => {
    // Controlled mode
    if (props.visibility !== 'auto')
        return props.visibility;
    if (hasScrollBefore.value && hasScrollAfter.value)
        return 'both';
    if (hasScrollBefore.value)
        return props.orientation === 'vertical' ? 'top' : 'left';
    if (hasScrollAfter.value)
        return props.orientation === 'vertical' ? 'bottom' : 'right';
    return 'none';
});
const isVertical = computed(() => props.orientation === 'vertical');
// Data attributes that drive the CSS mask (matches React/CSS contract).
const dataAttrs = computed(() => {
    const attrs = {};
    const s = shadow.value;
    if (s === 'both') {
        attrs[isVertical.value ? 'data-top-bottom-scroll' : 'data-left-right-scroll'] = 'true';
    }
    else if (s === 'top') {
        attrs['data-top-scroll'] = 'true';
    }
    else if (s === 'bottom') {
        attrs['data-bottom-scroll'] = 'true';
    }
    else if (s === 'left') {
        attrs['data-left-scroll'] = 'true';
    }
    else if (s === 'right') {
        attrs['data-right-scroll'] = 'true';
    }
    return attrs;
});
const classes = computed(() => cn('scroll-shadow', props.variant === 'fade' && 'scroll-shadow--fade', isVertical.value ? 'scroll-shadow--vertical' : 'scroll-shadow--horizontal', props.hideScrollBar && 'scroll-shadow--hide-scrollbar', props.class));
const style = computed(() => ({ '--scroll-shadow-size': `${props.size}px` }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    orientation: 'vertical',
    variant: 'fade',
    size: 40,
    offset: 0,
    visibility: 'auto',
    hideScrollBar: false,
    isEnabled: true,
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ref: "el",
    ...{ class: (__VLS_ctx.classes) },
    ...{ style: (__VLS_ctx.style) },
    'data-orientation': (__VLS_ctx.orientation),
    'data-scroll-shadow-size': (__VLS_ctx.size),
    'data-slot': "scroll-shadow",
    ...(__VLS_ctx.dataAttrs),
});
/** @type {typeof __VLS_ctx.el} */ ;
var __VLS_0 = {};
// @ts-ignore
var __VLS_1 = __VLS_0;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            el: el,
            dataAttrs: dataAttrs,
            classes: classes,
            style: style,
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
