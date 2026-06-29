import Card from './Card.vue';
import { defineComponent, h } from 'vue';
const CardHeader = defineComponent({ name: 'CardHeader', setup(_, { slots, attrs }) { return () => h('div', { class: 'card__header', 'data-slot': 'card-header', ...attrs }, slots.default?.()); } });
const CardTitle = defineComponent({ name: 'CardTitle', setup(_, { slots, attrs }) { return () => h('h3', { class: 'card__title', 'data-slot': 'card-title', ...attrs }, slots.default?.()); } });
const CardDescription = defineComponent({ name: 'CardDescription', setup(_, { slots, attrs }) { return () => h('p', { class: 'card__description', 'data-slot': 'card-description', ...attrs }, slots.default?.()); } });
const CardContent = defineComponent({ name: 'CardContent', setup(_, { slots, attrs }) { return () => h('div', { class: 'card__content', 'data-slot': 'card-content', ...attrs }, slots.default?.()); } });
const CardFooter = defineComponent({ name: 'CardFooter', setup(_, { slots, attrs }) { return () => h('div', { class: 'card__footer', 'data-slot': 'card-footer', ...attrs }, slots.default?.()); } });
const CompoundCard = Object.assign(Card, { Header: CardHeader, Title: CardTitle, Description: CardDescription, Content: CardContent, Footer: CardFooter });
export { CompoundCard as Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
