import { computed } from 'vue';
import Toast from './Toast.vue';
import { useToast, toast as toastApi } from './useToast';
const props = withDefaults(defineProps(), { placement: 'bottom-end' });
const { toasts } = useToast();
// For top placements newest should appear at the top, for bottom at the bottom.
const ordered = computed(() => props.placement.startsWith('top') ? [...toasts].slice().reverse() : [...toasts]);
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({ placement: 'bottom-end' });
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
// CSS variable injection 
// CSS variable injection end 
const __VLS_0 = {}.Teleport;
/** @type {[typeof __VLS_components.Teleport, typeof __VLS_components.Teleport, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    to: "body",
}));
const __VLS_2 = __VLS_1({
    to: "body",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
__VLS_3.slots.default;
__VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
    ...{ class: (`toast-region toast-region--${__VLS_ctx.placement} hui-toaster`) },
    'data-slot': "toast-region",
});
const __VLS_4 = {}.TransitionGroup;
/** @type {[typeof __VLS_components.TransitionGroup, typeof __VLS_components.TransitionGroup, ]} */ ;
// @ts-ignore
const __VLS_5 = __VLS_asFunctionalComponent(__VLS_4, new __VLS_4({
    name: "hui-toast",
}));
const __VLS_6 = __VLS_5({
    name: "hui-toast",
}, ...__VLS_functionalComponentArgsRest(__VLS_5));
__VLS_7.slots.default;
for (const [t] of __VLS_getVForSourceType((__VLS_ctx.ordered))) {
    /** @type {[typeof Toast, ]} */ ;
    // @ts-ignore
    const __VLS_8 = __VLS_asFunctionalComponent(Toast, new Toast({
        ...{ 'onClose': {} },
        key: (t.id),
        title: (t.title),
        description: (t.description),
        status: (t.status),
    }));
    const __VLS_9 = __VLS_8({
        ...{ 'onClose': {} },
        key: (t.id),
        title: (t.title),
        description: (t.description),
        status: (t.status),
    }, ...__VLS_functionalComponentArgsRest(__VLS_8));
    let __VLS_11;
    let __VLS_12;
    let __VLS_13;
    const __VLS_14 = {
        onClose: (...[$event]) => {
            __VLS_ctx.toastApi.close(t.id);
        }
    };
    var __VLS_10;
}
var __VLS_7;
var __VLS_3;
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            Toast: Toast,
            toastApi: toastApi,
            ordered: ordered,
        };
    },
    __typeProps: {},
    props: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
    props: {},
});
; /* PartiallyEnd: #4569/main.vue */
