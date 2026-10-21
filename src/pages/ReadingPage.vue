<script setup>
import { useHead } from '@unhead/vue'
import content from '../generated/content.json'
import { site } from '../data/site'

useHead({
  title: `阅读 · ${site.title}`,
  meta: [{ name: 'description', content: 'Chausin 的阅读书单和待读清单。' }],
})
</script>

<template>
  <div class="reading-page">
    <header class="page-head">
      <p class="mono-label">03 / READING</p>
      <h1 class="page-title">阅读</h1>
      <p class="page-lead">读过的书，和接下来想读的书。</p>
    </header>

    <section v-for="doc in content.reading" :key="doc.id" class="reading-doc">
      <div class="reading-head">
        <h2 class="reading-title">{{ doc.title }}</h2>
        <span class="mono-label">{{ doc.slug === '待读清单' ? 'TO READ' : 'READ' }}</span>
      </div>
      <article class="prose reading-prose" v-html="doc.html" />
    </section>
  </div>
</template>
