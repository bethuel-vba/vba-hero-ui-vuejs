import { ref } from 'vue';
import { Form, TextField, Label, Description, Button } from 'vba-heroui-vue';
export const meta = { title: 'Form', category: 'Forms' };
debugger; /* PartiallyEnd: #3632/both.vue */
export default await (async () => {
    const name = ref('');
    const email = ref('');
    const submitted = ref('');
    function onSubmit(e) {
        e.preventDefault();
        submitted.value = `${name.value} <${email.value}>`;
    }
    function onReset() {
        name.value = '';
        email.value = '';
        submitted.value = '';
    }
    debugger; /* PartiallyEnd: #3632/scriptSetup.vue */
    const __VLS_ctx = {};
    let __VLS_components;
    let __VLS_directives;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "space-y-8" },
    });
    __VLS_asFunctionalElement(__VLS_intrinsicElements.section, __VLS_intrinsicElements.section)({});
    __VLS_asFunctionalElement(__VLS_intrinsicElements.h3, __VLS_intrinsicElements.h3)({
        ...{ class: "mb-3 text-sm font-medium text-muted" },
    });
    const __VLS_0 = {}.Form;
    /** @type {[typeof __VLS_components.Form, typeof __VLS_components.Form, ]} */ ;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent(__VLS_0, new __VLS_0({
        ...{ 'onSubmit': {} },
        ...{ 'onReset': {} },
        ...{ class: "max-w-sm space-y-4" },
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onSubmit': {} },
        ...{ 'onReset': {} },
        ...{ class: "max-w-sm space-y-4" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_4;
    let __VLS_5;
    let __VLS_6;
    const __VLS_7 = {
        onSubmit: (__VLS_ctx.onSubmit)
    };
    const __VLS_8 = {
        onReset: (__VLS_ctx.onReset)
    };
    __VLS_3.slots.default;
    const __VLS_9 = {}.TextField;
    /** @type {[typeof __VLS_components.TextField, typeof __VLS_components.TextField, ]} */ ;
    // @ts-ignore
    const __VLS_10 = __VLS_asFunctionalComponent(__VLS_9, new __VLS_9({
        fullWidth: true,
    }));
    const __VLS_11 = __VLS_10({
        fullWidth: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_10));
    __VLS_12.slots.default;
    const __VLS_13 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_14 = __VLS_asFunctionalComponent(__VLS_13, new __VLS_13({
        for: "form-name",
    }));
    const __VLS_15 = __VLS_14({
        for: "form-name",
    }, ...__VLS_functionalComponentArgsRest(__VLS_14));
    __VLS_16.slots.default;
    var __VLS_16;
    const __VLS_17 = ((__VLS_ctx.TextField.Input));
    // @ts-ignore
    const __VLS_18 = __VLS_asFunctionalComponent(__VLS_17, new __VLS_17({
        id: "form-name",
        modelValue: (__VLS_ctx.name),
        placeholder: "Jane Doe",
    }));
    const __VLS_19 = __VLS_18({
        id: "form-name",
        modelValue: (__VLS_ctx.name),
        placeholder: "Jane Doe",
    }, ...__VLS_functionalComponentArgsRest(__VLS_18));
    var __VLS_12;
    const __VLS_21 = {}.TextField;
    /** @type {[typeof __VLS_components.TextField, typeof __VLS_components.TextField, ]} */ ;
    // @ts-ignore
    const __VLS_22 = __VLS_asFunctionalComponent(__VLS_21, new __VLS_21({
        fullWidth: true,
    }));
    const __VLS_23 = __VLS_22({
        fullWidth: true,
    }, ...__VLS_functionalComponentArgsRest(__VLS_22));
    __VLS_24.slots.default;
    const __VLS_25 = {}.Label;
    /** @type {[typeof __VLS_components.Label, typeof __VLS_components.Label, ]} */ ;
    // @ts-ignore
    const __VLS_26 = __VLS_asFunctionalComponent(__VLS_25, new __VLS_25({
        for: "form-email",
    }));
    const __VLS_27 = __VLS_26({
        for: "form-email",
    }, ...__VLS_functionalComponentArgsRest(__VLS_26));
    __VLS_28.slots.default;
    var __VLS_28;
    const __VLS_29 = ((__VLS_ctx.TextField.Input));
    // @ts-ignore
    const __VLS_30 = __VLS_asFunctionalComponent(__VLS_29, new __VLS_29({
        id: "form-email",
        modelValue: (__VLS_ctx.email),
        type: "email",
        placeholder: "you@example.com",
    }));
    const __VLS_31 = __VLS_30({
        id: "form-email",
        modelValue: (__VLS_ctx.email),
        type: "email",
        placeholder: "you@example.com",
    }, ...__VLS_functionalComponentArgsRest(__VLS_30));
    const __VLS_33 = {}.Description;
    /** @type {[typeof __VLS_components.Description, typeof __VLS_components.Description, ]} */ ;
    // @ts-ignore
    const __VLS_34 = __VLS_asFunctionalComponent(__VLS_33, new __VLS_33({}));
    const __VLS_35 = __VLS_34({}, ...__VLS_functionalComponentArgsRest(__VLS_34));
    __VLS_36.slots.default;
    var __VLS_36;
    var __VLS_24;
    __VLS_asFunctionalElement(__VLS_intrinsicElements.div, __VLS_intrinsicElements.div)({
        ...{ class: "flex gap-2" },
    });
    const __VLS_37 = {}.Button;
    /** @type {[typeof __VLS_components.Button, typeof __VLS_components.Button, ]} */ ;
    // @ts-ignore
    const __VLS_38 = __VLS_asFunctionalComponent(__VLS_37, new __VLS_37({
        type: "submit",
        variant: "primary",
    }));
    const __VLS_39 = __VLS_38({
        type: "submit",
        variant: "primary",
    }, ...__VLS_functionalComponentArgsRest(__VLS_38));
    __VLS_40.slots.default;
    var __VLS_40;
    const __VLS_41 = {}.Button;
    /** @type {[typeof __VLS_components.Button, typeof __VLS_components.Button, ]} */ ;
    // @ts-ignore
    const __VLS_42 = __VLS_asFunctionalComponent(__VLS_41, new __VLS_41({
        type: "reset",
        variant: "outline",
    }));
    const __VLS_43 = __VLS_42({
        type: "reset",
        variant: "outline",
    }, ...__VLS_functionalComponentArgsRest(__VLS_42));
    __VLS_44.slots.default;
    var __VLS_44;
    var __VLS_3;
    if (__VLS_ctx.submitted) {
        __VLS_asFunctionalElement(__VLS_intrinsicElements.p, __VLS_intrinsicElements.p)({
            ...{ class: "mt-3 text-xs text-muted" },
        });
        (__VLS_ctx.submitted);
    }
    /** @type {__VLS_StyleScopedClasses['space-y-8']} */ ;
    /** @type {__VLS_StyleScopedClasses['mb-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    /** @type {__VLS_StyleScopedClasses['max-w-sm']} */ ;
    /** @type {__VLS_StyleScopedClasses['space-y-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['gap-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['mt-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-xs']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-muted']} */ ;
    var __VLS_dollars;
    const __VLS_self = (await import('vue')).defineComponent({
        setup() {
            return {
                Form: Form,
                TextField: TextField,
                Label: Label,
                Description: Description,
                Button: Button,
                name: name,
                email: email,
                submitted: submitted,
                onSubmit: onSubmit,
                onReset: onReset,
            };
        },
    });
    return (await import('vue')).defineComponent({
        setup() {
            return {};
        },
    });
})(); /* PartiallyEnd: #4569/main.vue */
