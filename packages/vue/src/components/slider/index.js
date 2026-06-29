import Slider from './Slider.vue';
import { SliderRoot, SliderTrack, SliderRange, SliderThumb } from 'reka-ui';
import { defineComponent, h } from 'vue';
const SliderTrackPart = defineComponent({
    name: 'SliderTrack',
    setup(_, { slots, attrs }) {
        return () => h(SliderTrack, { class: 'slider__track', 'data-slot': 'slider-track', ...attrs }, () => slots.default?.());
    },
});
const SliderFill = defineComponent({
    name: 'SliderFill',
    setup(_, { attrs }) {
        return () => h(SliderRange, { class: 'slider__fill', 'data-slot': 'slider-fill', ...attrs });
    },
});
const SliderThumbPart = defineComponent({
    name: 'SliderThumb',
    setup(_, { slots, attrs }) {
        return () => h(SliderThumb, { class: 'slider__thumb', 'data-slot': 'slider-thumb', ...attrs }, () => slots.default?.());
    },
});
const SliderOutput = defineComponent({
    name: 'SliderOutput',
    setup(_, { slots, attrs }) {
        return () => h('output', { class: 'slider__output', 'data-slot': 'slider-output', ...attrs }, slots.default?.());
    },
});
const CompoundSlider = Object.assign(Slider, {
    Root: SliderRoot,
    Output: SliderOutput,
    Track: SliderTrackPart,
    Fill: SliderFill,
    Thumb: SliderThumbPart,
});
export { CompoundSlider as Slider, SliderRoot, SliderOutput, SliderTrackPart as SliderTrack, SliderFill, SliderThumbPart as SliderThumb };
