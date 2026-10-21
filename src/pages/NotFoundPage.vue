<script setup>
import { useHead } from '@unhead/vue'
import { site } from '../data/site'

useHead({
  title: `页面未找到 · ${site.title}`,
})
</script>

<template>
  <div class="not-found">
    <p class="mono-label">ERROR / 404</p>
    <p class="not-found-code">404</p>
    <h1 class="page-title">页面走丢了</h1>
    <p class="page-lead">你访问的地址不存在，或者内容已经被移动。</p>
    <RouterLink to="/" class="text-link">回到首页 <span aria-hidden="true">→</span></RouterLink>
  </div>
</template>
