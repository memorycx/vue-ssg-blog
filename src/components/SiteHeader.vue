<script setup>
import { useRoute } from 'vue-router'
import { site } from '../data/site'

const route = useRoute()

function isActive(to) {
  if (to === '/') return route.path === '/'
  return route.path === to || route.path.startsWith(`${to}/`)
}
</script>

<template>
  <header class="site-header">
    <div class="shell header-inner">
      <RouterLink to="/" class="brand" aria-label="返回首页">
        <span class="brand-name">{{ site.name }}</span>
        <span class="brand-label mono-label">{{ site.role }}</span>
      </RouterLink>

      <nav class="site-nav" aria-label="主导航">
        <RouterLink
          v-for="item in site.nav"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': isActive(item.to) }"
          :aria-current="isActive(item.to) ? 'page' : undefined"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
