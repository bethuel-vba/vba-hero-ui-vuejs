import { ref, onMounted, onUnmounted } from 'vue';
const STORAGE_KEY = 'heroui-vue-theme';
const subscribers = new Set();
let currentTheme = 'system';
function getSystemTheme() {
    if (typeof window === 'undefined')
        return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function applyTheme(theme) {
    if (typeof document === 'undefined')
        return;
    const root = document.documentElement;
    const resolved = theme === 'system' ? getSystemTheme() : theme;
    root.classList.remove('light', 'dark');
    root.removeAttribute('data-theme');
    if (resolved === 'dark') {
        root.classList.add('dark');
        root.setAttribute('data-theme', 'dark');
    }
    else if (resolved === 'light') {
        root.classList.add('light');
        root.setAttribute('data-theme', 'light');
    }
    else {
        root.setAttribute('data-theme', resolved);
    }
}
export function useTheme() {
    const theme = ref(currentTheme);
    function setTheme(newTheme) {
        currentTheme = newTheme;
        theme.value = newTheme;
        try {
            localStorage.setItem(STORAGE_KEY, newTheme);
        }
        catch { }
        applyTheme(newTheme);
        subscribers.forEach((fn) => fn());
    }
    function sync() {
        theme.value = currentTheme;
    }
    onMounted(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored && theme.value === 'system') {
            currentTheme = stored;
            theme.value = stored;
        }
        applyTheme(currentTheme);
        subscribers.add(sync);
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => {
            if (currentTheme === 'system')
                applyTheme('system');
        };
        mediaQuery.addEventListener('change', handleChange);
        onUnmounted(() => {
            subscribers.delete(sync);
            mediaQuery.removeEventListener('change', handleChange);
        });
    });
    const isDark = () => {
        const resolved = theme.value === 'system' ? getSystemTheme() : theme.value;
        return resolved === 'dark';
    };
    return { theme, setTheme, isDark };
}
