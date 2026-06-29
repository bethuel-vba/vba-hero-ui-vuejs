import { computed } from 'vue';
const defaultElementByType = {
    body: 'p',
    'body-sm': 'p',
    'body-xs': 'p',
    code: 'code',
    h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6',
};
const typeClass = {
    body: 'typography--body',
    'body-sm': 'typography--body-sm',
    'body-xs': 'typography--body-xs',
    code: 'typography--code',
    h1: 'typography--h1', h2: 'typography--h2', h3: 'typography--h3',
    h4: 'typography--h4', h5: 'typography--h5', h6: 'typography--h6',
};
const alignClass = {
    start: 'typography--align-start',
    center: 'typography--align-center',
    end: 'typography--align-end',
    justify: 'typography--align-justify',
};
const colorClass = {
    default: 'typography--color-default',
    muted: 'typography--color-muted',
};
const weightClass = {
    normal: 'typography--weight-normal',
    medium: 'typography--weight-medium',
    semibold: 'typography--weight-semibold',
    bold: 'typography--weight-bold',
};
const props = withDefaults(defineProps(), {
    type: 'body',
    align: 'start',
    color: 'default',
});
const tag = computed(() => (props.prose ? (props.as ?? 'div') : (props.as ?? defaultElementByType[props.type])));
const classes = computed(() => {
    if (props.prose) {
        return ['typography-prose', props.class].filter(Boolean).join(' ');
    }
    return [
        'typography',
        typeClass[props.type],
        alignClass[props.align],
        colorClass[props.color],
        props.weight ? weightClass[props.weight] : '',
        props.truncate ? 'typography--truncate' : '',
        props.class,
    ]
        .filter(Boolean)
        .join(' ');
});
debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
const __VLS_withDefaultsArg = (function (t) { return t; })({
    type: 'body',
    align: 'start',
    color: 'default',
});
const __VLS_ctx = {};
let __VLS_components;
let __VLS_directives;
const __VLS_0 = ((__VLS_ctx.tag));
// @ts-ignore
const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: (__VLS_ctx.prose ? 'prose' : 'typography'),
    dataType: (__VLS_ctx.prose ? undefined : __VLS_ctx.type),
}));
const __VLS_2 = __VLS_1({
    ...{ class: (__VLS_ctx.classes) },
    dataSlot: (__VLS_ctx.prose ? 'prose' : 'typography'),
    dataType: (__VLS_ctx.prose ? undefined : __VLS_ctx.type),
}, ...__VLS_functionalComponentArgsRest(__VLS_1));
var __VLS_4 = {};
__VLS_3.slots.default;
var __VLS_5 = {};
var __VLS_3;
// @ts-ignore
var __VLS_6 = __VLS_5;
[__VLS_dollars.$attrs,];
var __VLS_dollars;
const __VLS_self = (await import('vue')).defineComponent({
    setup() {
        return {
            tag: tag,
            classes: classes,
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
