<script lang="ts">
export const meta = { title: 'Tag Group', category: 'Data Display' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { TagGroup, Tag } from 'vba-heroui-vue'

const tags = ref<string[]>(['Vue', 'React', 'Svelte'])
const surfaceTags = ref<string[]>(['Design', 'Engineering'])
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Interactive (type to add, x to remove)</h3>
      <TagGroup v-model="tags">
        <TagGroup.List>
          <Tag v-for="tag in tags" :key="tag" :value="tag">
            <Tag.Text>{{ tag }}</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
          <TagGroup.Input placeholder="Add framework..." />
        </TagGroup.List>
      </TagGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Surface variant</h3>
      <TagGroup v-model="surfaceTags">
        <TagGroup.List>
          <Tag v-for="tag in surfaceTags" :key="tag" :value="tag" variant="surface">
            <Tag.Text>{{ tag }}</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
          <TagGroup.Input placeholder="Add team..." />
        </TagGroup.List>
      </TagGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Disabled</h3>
      <TagGroup :default-value="['Locked', 'Readonly']" disabled>
        <TagGroup.List>
          <Tag value="Locked">
            <Tag.Text>Locked</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
          <Tag value="Readonly">
            <Tag.Text>Readonly</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
        </TagGroup.List>
      </TagGroup>
    </section>
  </div>
</template>
