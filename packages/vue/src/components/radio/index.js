import Radio from './Radio.vue';
import RadioItem from './RadioItem.vue';
const CompoundRadio = Object.assign(Radio, { Item: RadioItem });
export { CompoundRadio as Radio, RadioItem };
