import { reactive, readonly } from 'vue';
const state = reactive({ toasts: [] });
let counter = 0;
const timers = new Map();
function close(id) {
    const t = state.toasts.find((x) => x.id === id);
    if (t)
        t.open = false;
    const timer = timers.get(id);
    if (timer) {
        clearTimeout(timer);
        timers.delete(id);
    }
    // Remove after exit transition
    setTimeout(() => {
        const idx = state.toasts.findIndex((x) => x.id === id);
        if (idx !== -1)
            state.toasts.splice(idx, 1);
    }, 200);
}
function add(options) {
    const id = `toast-${++counter}`;
    const timeout = options.timeout ?? 4000;
    state.toasts.push({ id, open: true, status: 'default', ...options });
    if (timeout > 0) {
        timers.set(id, setTimeout(() => close(id), timeout));
    }
    return id;
}
function clear() {
    state.toasts.forEach((t) => close(t.id));
}
function withStatus(status) {
    return (message, options = {}) => add({ title: message, status, ...options });
}
export const toast = Object.assign((message, options = {}) => add({ title: message, ...options }), {
    success: withStatus('success'),
    warning: withStatus('warning'),
    danger: withStatus('danger'),
    info: withStatus('accent'),
    close,
    clear,
});
export function useToast() {
    return {
        toasts: readonly(state.toasts),
        toast,
        close,
        clear,
    };
}
