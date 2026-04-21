<template>
  <div class="not-found">
    <div class="nf-content">
      <span class="nf-code">404</span>
      <h1 class="nf-title">Page not found</h1>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <RouterLink to="/" class="btn btn-primary" style="margin-top:2rem">← Back to Home</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: var(--color-bg);
}
.nf-content { display: flex; flex-direction: column; align-items: center; gap: var(--space-4); }
.nf-code {
  font-family: var(--font-serif);
  font-size: clamp(6rem, 20vw, 12rem);
  color: var(--color-text-faint);
  line-height: 1;
  font-style: italic;
}
.nf-title { color: var(--color-text-strong); }
p { color: var(--color-text-muted); }
</style>
