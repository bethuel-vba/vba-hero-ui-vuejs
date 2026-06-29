<script lang="ts">
export const meta = { title: 'Tag', category: 'Data Display' }
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { TagGroup, Tag } from 'vba-heroui-vue'

const sizes = ref<string[]>(['Small', 'Medium', 'Large'])
const variants = ref<string[]>(['Default', 'Surface'])
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Sizes</h3>
      <TagGroup v-model="sizes">
        <TagGroup.List>
          <Tag value="Small" size="sm">
            <Tag.Text>Small</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
          <Tag value="Medium" size="md">
            <Tag.Text>Medium</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
          <Tag value="Large" size="lg">
            <Tag.Text>Large</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
        </TagGroup.List>
      </TagGroup>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Variants</h3>
      <TagGroup v-model="variants">
        <TagGroup.List>
          <Tag value="Default" variant="default">
            <Tag.Text>Default</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
          <Tag value="Surface" variant="surface">
            <Tag.Text>Surface</Tag.Text>
            <Tag.RemoveButton />
          </Tag>
        </TagGroup.List>
      </TagGroup>
    </section>
  </div>
</template>
