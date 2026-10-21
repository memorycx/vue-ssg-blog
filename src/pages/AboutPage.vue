<script setup>
import { useHead } from '@unhead/vue'
import content from '../generated/content.json'
import { site } from '../data/site'

useHead({
  title: `关于 · ${site.title}`,
  meta: [{ name: 'description', content: '关于Chausin。' }],
})
</script>

<template>
  <div class="about-page">
    <header class="page-head">
      <p class="mono-label">05 / ABOUT</p>
      <h1 class="page-title">关于</h1>
    </header>

    <div class="about-intro">
      <p>{{ site.intro }}</p>
      <p>
        除了写代码，我也在记录日常、读书和理财。这个站点用来存放这些内容，
        也用来回答“我最近在做什么”。
      </p>
      <div v-if="site.email || site.github" class="about-contact">
        <a v-if="site.email" :href="`mailto:${site.email}`" class="text-link">{{ site.email }}</a>
        <a v-if="site.github" :href="site.github" class="text-link" target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
    </div>

    <section class="about-section">
      <span class="section-label mono-label">THIS SITE</span>
      <dl class="site-meta">
        <template v-for="item in site.meta" :key="item.label">
          <dt>{{ item.label }}</dt>
          <dd>{{ item.value }}</dd>
        </template>
      </dl>
    </section>

    <section v-for="doc in content.site" :key="doc.id" class="about-section">
      <span class="section-label mono-label">HISTORY</span>
      <article class="prose about-prose" v-html="doc.html" />
    </section>
  </div>
</template>
