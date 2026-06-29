<script setup lang="ts">
import { computed, ref } from 'vue'
import { useTheme } from 'vba-heroui-vue'

const { setTheme, isDark } = useTheme()

// Auto-discover every demo in ./demos/*.vue — each file = one component showcase.
const modules = import.meta.glob('./demos/*.vue', { eager: true }) as Record<
  string,
  { default: unknown; meta?: { title?: string; category?: string } }
>

interface DemoEntry {
  id: string
  title: string
  category: string
  component: unknown
}

const CATEGORY_ORDER = [
  'Buttons',
  'Forms',
  'Date & Time',
  'Color',
  'Navigation',
  'Collections',
  'Overlays',
  'Data Display',
  'Feedback',
  'Typography',
  'Layout',
  'Uncategorized',
]

const demos = computed<DemoEntry[]>(() =>
  Object.entries(modules)
    .map(([path, mod]) => {
      const id = path.split('/').pop()!.replace('.vue', '')
      const title = mod.meta?.title ?? id.replace(/(^|-)(\w)/g, (_, d, c) => (d ? ' ' : '') + c.toUpperCase())
      const category = mod.meta?.category ?? 'Uncategorized'
      return { id, title, category, component: mod.default }
    })
    .sort((a, b) => a.title.localeCompare(b.title)),
)

const grouped = computed(() => {
  const map = new Map<string, DemoEntry[]>()
  for (const d of demos.value) {
    if (!map.has(d.category)) map.set(d.category, [])
    map.get(d.category)!.push(d)
  }
  return [...map.entries()].sort(
    (a, b) => CATEGORY_ORDER.indexOf(a[0]) - CATEGORY_ORDER.indexOf(b[0]),
  )
})

const selectedId = ref<string>('')
const current = computed(() => demos.value.find((d) => d.id === selectedId.value) ?? demos.value[0])

const query = ref('')
const filtered = computed(() =>
  grouped.value
    .map(([cat, items]) => [cat, items.filter((i) => i.title.toLowerCase().includes(query.value.toLowerCase()))] as const)
    .filter(([, items]) => items.length > 0),
)
</script>

<template>
  <div class="flex min-h-screen bg-background text-foreground">
    <!-- Sidebar -->
    <aside class="sticky top-0 flex h-screen w-64 shrink-0 flex-col border-r border-border bg-surface">
      <div class="flex items-center justify-between gap-2 border-b border-border p-4">
        <span class="font-semibold">HeroUI Vue</span>
        <button class="button button--ghost button--sm button--icon-only" :aria-label="isDark() ? 'Light' : 'Dark'" @click="setTheme(isDark() ? 'light' : 'dark')">
          {{ isDark() ? '☀️' : '🌙' }}
        </button>
      </div>
      <div class="p-3">
        <input v-model="query" class="input w-full" type="search" placeholder="Search components…" />
      </div>
      <nav class="min-h-0 flex-1 overflow-y-auto px-2 pb-6">
        <p class="px-2 pt-2 text-xs text-muted">{{ demos.length }} components</p>
        <template v-for="[cat, items] in filtered" :key="cat">
          <p class="px-2 pt-4 pb-1 text-xs font-semibold tracking-wide text-muted uppercase">{{ cat }}</p>
          <button
            v-for="d in items"
            :key="d.id"
            class="block w-full rounded-lg px-2 py-1.5 text-left text-sm transition-colors"
            :class="(current && current.id === d.id) ? 'bg-accent-soft text-accent-soft-foreground' : 'text-foreground hover:bg-surface-secondary'"
            @click="selectedId = d.id"
          >
            {{ d.title }}
          </button>
        </template>
      </nav>
    </aside>

    <!-- Main -->
    <main class="min-w-0 flex-1 overflow-x-hidden">
      <div class="mx-auto max-w-3xl px-8 py-10">
        <template v-if="current">
          <header class="mb-8">
            <p class="text-xs font-medium tracking-wide text-muted uppercase">{{ current.category }}</p>
            <h1 class="mt-1 text-2xl font-semibold">{{ current.title }}</h1>
          </header>
          <component :is="current.component" />
        </template>
        <p v-else class="text-muted">No demos found.</p>
      </div>
    </main>
  </div>
</template>
