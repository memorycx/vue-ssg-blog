<script setup>
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import content from '../generated/content.json'
import { site } from '../data/site'
import { formatType } from '../utils/format'

const props = defineProps({
  year: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
  },
})

const article = computed(() => content.articles.find(
  item => item.year === Number(props.year) && item.slug === props.slug,
))
const index = computed(() => content.articles.findIndex(
  item => item.year === Number(props.year) && item.slug === props.slug,
))
const newer = computed(() => (index.value > 0 ? content.articles[index.value - 1] : null))
const older = computed(() => (
  index.value >= 0 && index.value < content.articles.length - 1
    ? content.articles[index.value + 1]
    : null
))

useHead(computed(() => ({
  title: article.value ? `${article.value.title} · ${site.title}` : `文章未找到 · ${site.title}`,
  meta: article.value
    ? [{ name: 'description', content: article.value.excerpt }]
    : [],
})))

const typeLabel = computed(() => (article.value ? formatType(article.value.type) : ''))
</script>

<template>
  <div v-if="article" class="article-page">
    <div class="article-top">
      <RouterLink to="/writing" class="back-link">← 返回写作</RouterLink>
      <p class="article-path mono-label">~{{ article.path }}</p>
    </div>

    <header class="article-header">
      <div class="article-meta">
        <span class="mono-label">{{ article.date || article.year }}</span>
        <span class="meta-dot" aria-hidden="true">·</span>
        <span class="article-row-type">{{ typeLabel }}</span>
        <span class="meta-dot" aria-hidden="true">·</span>
        <span class="mono-label">{{ article.readingMinutes }} MIN</span>
      </div>
      <h1 class="article-title">{{ article.title }}</h1>
    </header>

    <div class="article-body">
      <article class="prose" v-html="article.html" />
    </div>

    <nav v-if="newer || older" class="article-nav" aria-label="相邻文章">
      <RouterLink v-if="newer" :to="newer.path" class="article-nav-item">
        <span class="mono-label">← 上一篇</span>
        <strong>{{ newer.title }}</strong>
      </RouterLink>
      <span v-else />

      <RouterLink v-if="older" :to="older.path" class="article-nav-item article-nav-next">
        <span class="mono-label">下一篇 →</span>
        <strong>{{ older.title }}</strong>
      </RouterLink>
    </nav>
  </div>

  <div v-else class="article-page">
    <div class="article-top">
      <RouterLink to="/writing" class="back-link">← 返回写作</RouterLink>
    </div>
    <header class="article-header">
      <p class="mono-label">ERROR / 404</p>
      <h1 class="article-title">文章未找到</h1>
    </header>
    <p class="page-lead">这篇文章可能已被移动或删除。</p>
    <RouterLink to="/writing" class="text-link">返回写作 <span aria-hidden="true">→</span></RouterLink>
  </div>
</template>
