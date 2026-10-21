<script setup>
import { formatType } from '../utils/format'

defineProps({
  article: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <RouterLink :to="article.path" class="article-row">
    <span class="article-row-date mono-label">{{ article.date || '—' }}</span>
    <span class="article-row-type">{{ formatType(article.type) }}</span>
    <span class="article-row-title">{{ article.title }}</span>
    <span class="article-row-time mono-label">{{ article.readingMinutes }} MIN</span>
  </RouterLink>
</template>
