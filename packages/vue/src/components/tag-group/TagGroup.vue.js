import { computed } from 'vue';
import { TagsInputRoot } from 'reka-ui';
import { tagGroupVariants } from './tag-group.styles';
const props = defineProps();
const emit = defineEmits();
const slots = tagGroupVariants();
const baseClass = computed(() => slots.base({ class: props.class }));
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = {}.TagsInputRoot;
/** @type {[typeof __VLS_components.TagsInputRoot, typeof __VLS_components.TagsInputRoot, ]} */ ;
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "tag-group",
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
    duplicate: (__VLS_ctx.duplicate),
    addOnPaste: (__VLS_ctx.addOnPaste),
}));
const __VLS_2 = __VLS_1({
    ...{ 'onUpdate:modelValue': {} },
    ...{ class: (__VLS_ctx.baseClass) },
    dataSlot: "tag-group",
    modelValue: (__VLS_ctx.modelValue),
    defaultValue: (__VLS_ctx.defaultValue),
    disabled: (__VLS_ctx.disabled),
    duplicate: (__VLS_ctx.duplicate),
    addOnPaste: (__VLS_ctx.addOnPaste),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
let __VLS_4;
let __VLS_5;
let __VLS_6;
const __VLS_7 = {
    'onUpdate:modelValue': (...[$event]) => {
        __VLS_ctx.emit('update:modelValue', $event);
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
            TagsInputRoot: TagsInputRoot,
            emit: emit,
            baseClass: baseClass,
        };
    },
    __typeEmits: {},
    __typeProps: {},
});
const __VLS_component = (await import('vue')).defineComponent({
    setup() {
        return {};
    },
    __typeEmits: {},
    __typeProps: {},
});
export default {};
; /* PartiallyEnd: #4569/main.vue */
