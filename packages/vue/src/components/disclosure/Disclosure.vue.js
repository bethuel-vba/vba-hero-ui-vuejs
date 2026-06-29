import { CollapsibleRoot } from 'reka-ui';
import { computed } from 'vue';
import { cn } from '@heroui-vue/core';
const props = withDefaults(defineProps(), {});
const emit = defineEmits();
// CRITICAL reka gotcha: never bind `open`/`defaultOpen` to undefined or the
// disclosure silently never opens. Only include keys that were actually passed.
const rootProps = computed(() => {
    const p = {};
    if (props.open !== undefined)
        p.open = props.open;
    if (props.defaultOpen !== undefined)
        p.defaultOpen = props.defaultOpen;
    if (props.disabled !== undefined)
        p.disabled = props.disabled;
    if (props.unmountOnHide !== undefined)
        p.unmountOnHide = props.unmountOnHide;
    return p;
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.CollapsibleRoot;
/** @type {[typeof __VLS_components.CollapsibleRoot, typeof __VLS_components.CollapsibleRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:open': {} },
    dataSlot: "disclosure",
    ...{ class: (__VLS_ctx.cn('disclosure', props.class)) },
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:open': {} },
    dataSlot: "disclosure",
    ...{ class: (__VLS_ctx.cn('disclosure', props.class)) },
    ...({ ...__VLS_ctx.rootProps, ...__VLS_ctx.$attrs }),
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
var __VLS_3;
// @ts-ignore
var __VLS_10 = __VLS_9;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            CollapsibleRoot: CollapsibleRoot,
            cn: cn,
            emit: emit,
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
