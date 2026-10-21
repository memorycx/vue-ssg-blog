<script setup>
import { useHead } from '@unhead/vue'
import { projects } from '../data/projects'
import { site } from '../data/site'

useHead({
  title: `项目 · ${site.title}`,
  meta: [{ name: 'description', content: 'Chausin 做过的项目，以及它们背后的问题。' }],
})
</script>

<template>
  <div class="projects-page">
    <div class="project-list">
      <article v-for="project in projects" :id="project.id" :key="project.id" class="project-entry">
        <div class="project-plate">
          <img
            v-if="project.cover"
            :src="project.cover"
            :alt="`${project.name} 界面截图`"
            class="project-cover-image"
            loading="lazy"
            decoding="async"
          >
          <div v-else class="project-cover" aria-hidden="true">
            <span class="project-cover-index">{{ project.index }}</span>
            <span class="project-cover-name">{{ project.name }}</span>
            <span class="project-cover-stack">{{ project.stack.join(' · ') }}</span>
          </div>
        </div>

        <div class="project-body">
          <header class="project-entry-head">
            <div class="project-entry-meta">
              <span class="mono-label">{{ project.index }}</span>
              <span class="mono-label">{{ project.year }}</span>
              <span class="project-role">{{ project.role }}</span>
            </div>
            <p class="project-summary">{{ project.summary }}</p>
          </header>

          <div class="project-detail-grid">
            <div>
              <span class="detail-label mono-label">BACKGROUND</span>
              <p>{{ project.background }}</p>
            </div>
            <div>
              <span class="detail-label mono-label">IMPLEMENTATION</span>
              <p>{{ project.implementation }}</p>
            </div>
          </div>

          <div class="project-foot">
            <div>
              <span class="mono-label">STACK</span>
              <ul class="stack-list">
                <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
              </ul>
            </div>
            <div class="project-links">
              <template v-if="project.links && project.links.length">
                <a
                  v-for="link in project.links"
                  :key="link.href"
                  :href="link.href"
                  class="text-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {{ link.label }} ↗
                </a>
              </template>
              <span v-else class="muted">代码 / 演示链接待补充</span>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
