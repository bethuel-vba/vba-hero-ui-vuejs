import AlertDialog from './AlertDialog.vue';
import AlertDialogIcon from './AlertDialogIcon.vue';
import { defineComponent, h } from 'vue';
import { AlertDialogTrigger, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel } from 'reka-ui';
const AlertDialogHeader = defineComponent({ name: 'AlertDialogHeader', setup(_, { slots, attrs }) { return () => h('div', { 'data-slot': 'alert-dialog-header', class: 'alert-dialog__header', ...attrs }, slots.default?.()); } });
const AlertDialogHeading = defineComponent({ name: 'AlertDialogHeading', setup(_, { slots, attrs }) { return () => h(AlertDialogTitle, { 'data-slot': 'alert-dialog-heading', class: 'alert-dialog__heading', ...attrs }, slots.default); } });
const AlertDialogBody = defineComponent({ name: 'AlertDialogBody', setup(_, { slots, attrs }) { return () => h(AlertDialogDescription, { 'data-slot': 'alert-dialog-body', class: 'alert-dialog__body', as: 'div', ...attrs }, slots.default); } });
const AlertDialogFooter = defineComponent({ name: 'AlertDialogFooter', setup(_, { slots, attrs }) { return () => h('div', { 'data-slot': 'alert-dialog-footer', class: 'alert-dialog__footer', ...attrs }, slots.default?.()); } });
const CompoundAlertDialog = Object.assign(AlertDialog, {
    Trigger: AlertDialogTrigger,
    Header: AlertDialogHeader,
    Heading: AlertDialogHeading,
    Body: AlertDialogBody,
    Footer: AlertDialogFooter,
    Icon: AlertDialogIcon,
    Action: AlertDialogAction,
    Cancel: AlertDialogCancel,
});
export { CompoundAlertDialog as AlertDialog, AlertDialogTrigger, AlertDialogHeader, AlertDialogHeading, AlertDialogBody, AlertDialogFooter, AlertDialogIcon, AlertDialogAction, AlertDialogCancel, };
