<script setup>
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import content from '../generated/content.json'
import { site } from '../data/site'

useHead({
  title: site.title,
  meta: [{ name: 'description', content: site.description }],
})

const latest = computed(() => content.articles[0])
</script>

<template>
  <div class="home-page">
    <div class="home-main">
      <img
        src="/a.svg"
        alt=""
        class="home-illustration"
        aria-hidden="true"
        loading="eager"
        decoding="async"
      >

      <div class="home-content">
        <header class="home-greeting">
          <span class="home-wave" aria-hidden="true">👋</span>
          <div class="home-greeting-body">
            <h1 class="home-title">
              你好，<br>
              我是 <span class="home-name">{{ site.name }}</span>
            </h1>
            <p class="home-subtitle">{{ site.tagline }}</p>
            <div class="home-actions">
              <RouterLink to="/writing" class="home-button home-button-primary">
                读文章 <span aria-hidden="true">→</span>
              </RouterLink>
              <RouterLink to="/projects" class="home-button">
                看项目 <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </div>
        </header>

        <div class="home-sections">
          <section class="home-section">
            <h2 class="home-section-label">介绍</h2>
            <div class="home-section-body">
              <p>{{ site.intro }}</p>
              <p>除了写代码，我也在记录日常、读书和理财。</p>
            </div>
          </section>

          <section class="home-section">
            <h2 class="home-section-label">近期活动</h2>
            <div class="home-section-body">
              <p v-if="latest">
                最近写了
                <RouterLink :to="latest.path" class="home-inline-link">{{ latest.title }}</RouterLink>。
              </p>
              <p v-for="item in site.activities" :key="item">{{ item }}</p>
            </div>
          </section>

          <section class="home-section">
            <h2 class="home-section-label">个人偏好</h2>
            <div class="home-section-body">
              <p v-for="item in site.preferences" :key="item">{{ item }}</p>
            </div>
          </section>

          <section class="home-section">
            <h2 class="home-section-label">关于主页</h2>
            <div class="home-section-body">
              <p>用 Vue 3 + Vite 自己搭建，文章来自独立的 Markdown 仓库，部署在 Cloudflare Pages。</p>
              <p>
                <RouterLink to="/about" class="home-inline-link">更多关于本站 →</RouterLink>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>
