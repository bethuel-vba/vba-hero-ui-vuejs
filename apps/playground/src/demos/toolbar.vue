<script lang="ts">
export const meta = { title: 'Toolbar', category: 'Navigation' }
</script>

<script setup lang="ts">
import { Toolbar } from 'vba-heroui-vue'
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Default (horizontal)</h3>
      <Toolbar aria-label="Text formatting">
        <Toolbar.ToggleGroup type="multiple" aria-label="Style">
          <Toolbar.ToggleItem value="bold">Bold</Toolbar.ToggleItem>
          <Toolbar.ToggleItem value="italic">Italic</Toolbar.ToggleItem>
          <Toolbar.ToggleItem value="underline">Underline</Toolbar.ToggleItem>
        </Toolbar.ToggleGroup>
        <Toolbar.Separator />
        <Toolbar.Button>Copy</Toolbar.Button>
        <Toolbar.Button>Paste</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Link href="#">Help</Toolbar.Link>
      </Toolbar>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Attached</h3>
      <Toolbar is-attached aria-label="Attached toolbar">
        <Toolbar.Button>Undo</Toolbar.Button>
        <Toolbar.Button>Redo</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button>Save</Toolbar.Button>
      </Toolbar>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Vertical</h3>
      <Toolbar orientation="vertical" aria-label="Vertical toolbar">
        <Toolbar.Button>Top</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button>Middle</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button>Bottom</Toolbar.Button>
      </Toolbar>
    </section>
  </div>
</template>
