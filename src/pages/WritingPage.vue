<script setup>
import { computed, ref } from 'vue'
import { useHead } from '@unhead/vue'
import content from '../generated/content.json'
import { site } from '../data/site'
import ArticleRow from '../components/ArticleRow.vue'

useHead({
  title: `写作 · ${site.title}`,
  meta: [{ name: 'description', content: 'Chausin 写过的日常和读后感。' }],
})

const selectedYear = ref('all')
const selectedType = ref('all')

const years = content.years

const filtered = computed(() => content.articles.filter((article) => {
  if (selectedYear.value !== 'all' && article.year !== Number(selectedYear.value)) return false
  if (selectedType.value !== 'all' && article.type !== selectedType.value) return false
  return true
}))

const TYPE_ORDER = { reading: 0, daily: 1 }

const groups = computed(() => {
  const map = new Map()

  for (const article of filtered.value) {
    if (!map.has(article.year)) map.set(article.year, [])
    map.get(article.year).push(article)
  }

  return [...map.entries()].map(([year, items]) => ({
    year,
    items: [...items].sort((a, b) => TYPE_ORDER[a.type] - TYPE_ORDER[b.type]),
  }))
})
</script>

<template>
  <div class="writing-page">
    <header class="page-head">
      <p class="mono-label">01 / WRITING</p>
      <h1 class="page-title">写作</h1>
      <p class="page-lead">
        共 {{ content.stats.articles }} 篇：日常 {{ content.stats.daily }} 篇，读后感 {{ content.stats.reading }} 篇。
      </p>
    </header>

    <div class="filters">
      <div class="filter-line">
        <span class="filter-key mono-label">YEAR</span>
        <button
          type="button"
          class="filter-value"
          :class="{ 'is-active': selectedYear === 'all' }"
          :aria-pressed="selectedYear === 'all'"
          @click="selectedYear = 'all'"
        >
          全部
        </button>
        <template v-for="year in years" :key="year">
          <span class="filter-sep" aria-hidden="true">/</span>
          <button
            type="button"
            class="filter-value"
            :class="{ 'is-active': selectedYear === String(year) }"
            :aria-pressed="selectedYear === String(year)"
            @click="selectedYear = String(year)"
          >
            {{ year }}
          </button>
        </template>
      </div>

      <div class="filter-line">
        <span class="filter-key mono-label">TYPE</span>
        <button
          type="button"
          class="filter-value"
          :class="{ 'is-active': selectedType === 'all' }"
          :aria-pressed="selectedType === 'all'"
          @click="selectedType = 'all'"
        >
          全部
        </button>
        <span class="filter-sep" aria-hidden="true">/</span>
        <button
          type="button"
          class="filter-value"
          :class="{ 'is-active': selectedType === 'daily' }"
          :aria-pressed="selectedType === 'daily'"
          @click="selectedType = 'daily'"
        >
          日常
        </button>
        <span class="filter-sep" aria-hidden="true">/</span>
        <button
          type="button"
          class="filter-value"
          :class="{ 'is-active': selectedType === 'reading' }"
          :aria-pressed="selectedType === 'reading'"
          @click="selectedType = 'reading'"
        >
          读后感
        </button>
      </div>
    </div>

    <section v-for="group in groups" :key="group.year" class="year-group">
      <div class="year-head">
        <h2 class="year-title">{{ group.year }}</h2>
        <span class="mono-label">{{ group.items.length }} ENTRIES</span>
      </div>
      <div class="article-rows">
        <ArticleRow v-for="article in group.items" :key="article.id" :article="article" />
      </div>
    </section>

    <p v-if="!filtered.length" class="year-empty">这个筛选条件下还没有文章。</p>
  </div>
</template>
