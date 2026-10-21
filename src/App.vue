<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'

const route = useRoute()
const isHome = computed(() => route.path === '/')
</script>

<template>
  <a class="skip-link" href="#main">跳到正文</a>

  <div class="site-shell">
    <SiteHeader />

    <main id="main" class="site-main" :class="{ 'site-main-home': isHome }">
      <RouterView v-if="isHome" />
      <div v-else class="shell">
        <RouterView />
      </div>
    </main>

    <SiteFooter />
  </div>
</template>
