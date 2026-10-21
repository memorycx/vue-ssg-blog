<script setup>
import { site } from '../data/site'
</script>

<template>
  <footer class="site-footer">
    <div class="shell footer-inner">
      <p class="footer-copy">© 2025–2026 {{ site.name }}</p>
      <p class="footer-meta mono-label">VUE 3 / VITE / CLOUDFLARE PAGES</p>
      <a href="#main" class="footer-top mono-label">TOP ↑</a>
    </div>
  </footer>
</template>
