import { ColorFieldInput as RekaColorFieldInput } from 'reka-ui';
import { cn } from '@heroui-vue/core';
import { computed } from 'vue';
defineOptions({ inheritAttrs: false });
const props = defineProps();
const inputClass = computed(() => cn('color-input-group__input', props.class));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.RekaColorFieldInput;
/** @type {[typeof __VLS_components.RekaColorFieldInput, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.inputClass) },
    dataSlot: "color-input-group-input",
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.inputClass) },
    dataSlot: "color-input-group-input",
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
var __VLS_3;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            RekaColorFieldInput: RekaColorFieldInput,
            inputClass: inputClass,
        };
    },
    __typeProps: {},
});
export default (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeProps: {},
});
; /* PartiallyEnd: #4569/main.vue */
