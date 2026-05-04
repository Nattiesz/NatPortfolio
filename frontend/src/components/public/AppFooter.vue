<template>
  <footer class="footer">
    <div class="footer-container footer-inner">
      <span class="footer-name">{{ profile?.name || 'Portfolio' }}</span>
      <span class="footer-copy">© {{ year }} — All rights reserved</span>
      <span class="footer-built">Crafted with ♥ by {{ profile?.name || 'Nat' }}</span>
    </div>
  </footer>
</template>

<script setup>
defineProps({ profile: Object })
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  border-top: 1px solid var(--color-border);
  padding: var(--space-6) 0;
}
.footer-container {
  width: 100%;
  padding: 0 var(--space-8);
}
.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-3);
}
@media (max-width: 768px) {
  .footer-container { padding: 0 var(--space-6); }
}

.footer-name {
  font-family: var(--font-serif);
  font-style: italic;
  color: var(--color-text-strong);
  font-size: 1rem;
}
.footer-copy, .footer-built {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}
@media (max-width: 600px) {
  .footer-inner { justify-content: center; text-align: center; }
}
</style>
