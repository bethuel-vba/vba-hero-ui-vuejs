import Alert from './Alert.vue';
import { defineComponent, h } from 'vue';
const AlertTitle = defineComponent({ name: 'AlertTitle', setup(_, { slots, attrs }) { return () => h('p', { class: 'alert__title', 'data-slot': 'alert-title', ...attrs }, slots.default?.()); } });
const AlertDescription = defineComponent({ name: 'AlertDescription', setup(_, { slots, attrs }) { return () => h('span', { class: 'alert__description', 'data-slot': 'alert-description', ...attrs }, slots.default?.()); } });
const CompoundAlert = Object.assign(Alert, { Title: AlertTitle, Description: AlertDescription });
export { CompoundAlert as Alert, AlertTitle, AlertDescription };
