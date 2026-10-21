<script setup>
import { useHead } from '@unhead/vue'
import content from '../generated/content.json'
import { site } from '../data/site'

useHead({
  title: `理财 · ${site.title}`,
  meta: [{ name: 'description', content: 'Chausin 的个人理财日志。' }],
})
</script>

<template>
  <div class="finance-page">
    <header class="page-head">
      <p class="mono-label">04 / FINANCE</p>
      <h1 class="page-title">理财</h1>
      <p class="page-lead">资产配置、定投和现金流的记录。</p>
      <p class="finance-note mono-label">PERSONAL LOG / NOT INVESTMENT ADVICE</p>
    </header>

    <section v-for="doc in content.finance" :key="doc.id" class="finance-doc">
      <article class="prose finance-prose" v-html="doc.html" />
    </section>
  </div>
</template>
