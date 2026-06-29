<script lang="ts">
export const meta = { title: 'Typography', category: 'Typography' }
</script>

<script setup lang="ts">
import { Typography } from 'vba-heroui-vue'

type Type = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'body-sm' | 'body-xs' | 'code'
type Align = 'start' | 'center' | 'end' | 'justify'
type Color = 'default' | 'muted'
type Weight = 'normal' | 'medium' | 'semibold' | 'bold'

const headings: Type[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
const bodies: Type[] = ['body', 'body-sm', 'body-xs']
const aligns: Align[] = ['start', 'center', 'end', 'justify']
const colors: Color[] = ['default', 'muted']
const weights: Weight[] = ['normal', 'medium', 'semibold', 'bold']
</script>

<template>
  <div class="space-y-8">
    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Headings</h3>
      <div class="space-y-2">
        <Typography v-for="t in headings" :key="t" :type="t">{{ t.toUpperCase() }} heading</Typography>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Body</h3>
      <div class="space-y-2">
        <Typography v-for="t in bodies" :key="t" :type="t">
          Body text variant "{{ t }}" — the quick brown fox jumps over the lazy dog.
        </Typography>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Code</h3>
      <Typography type="code">npm install vba-heroui-vue</Typography>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Color</h3>
      <div class="space-y-2">
        <Typography v-for="c in colors" :key="c" :color="c">Color "{{ c }}" text</Typography>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Weight</h3>
      <div class="space-y-2">
        <Typography v-for="w in weights" :key="w" :weight="w">Weight "{{ w }}"</Typography>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Alignment</h3>
      <div class="space-y-2">
        <Typography v-for="a in aligns" :key="a" :align="a">Aligned "{{ a }}"</Typography>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Truncate</h3>
      <div class="max-w-xs">
        <Typography truncate>
          This is a very long single line of text that should be truncated with an ellipsis when it overflows.
        </Typography>
      </div>
    </section>

    <section>
      <h3 class="mb-3 text-sm font-medium text-muted">Prose</h3>
      <Typography prose class="max-w-prose">
        <h2>Prose container</h2>
        <p>Raw HTML children are styled automatically, including <a href="#">links</a>, <code>inline code</code>, and <strong>bold</strong> text.</p>
        <ul>
          <li>First item</li>
          <li>Second item</li>
        </ul>
        <blockquote>A styled blockquote.</blockquote>
      </Typography>
    </section>
  </div>
</template>
