<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-container">
      <!-- Logo -->
      <RouterLink to="/" class="nav-logo">
        <span class="logo-text">{{ profile?.name?.split(' ')[0] || 'Portfolio' }}</span>
      </RouterLink>

      <!-- Desktop Nav -->
      <ul class="nav-links" :class="{ open: menuOpen }">
        <li><a href="#work" @click="closeMenu">Work</a></li>
        <li><a href="#about" @click="closeMenu">About</a></li>
        <li><a href="#contact" @click="closeMenu">Contact</a></li>
      </ul>

      <!-- Hamburger (mobile) -->
      <button class="nav-hamburger" @click="toggleMenu" :aria-expanded="menuOpen" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>

  <!-- Mobile overlay -->
  <Transition name="fade">
    <div v-if="menuOpen" class="nav-overlay" @click="closeMenu" />
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

defineProps({ profile: Object })

const isScrolled = ref(false)
const menuOpen = ref(false)

function onScroll() { isScrolled.value = window.scrollY > 40 }
function toggleMenu() { menuOpen.value = !menuOpen.value }
function closeMenu() { menuOpen.value = false }

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: var(--nav-height);
  z-index: var(--z-nav);
  transition: background 0.3s ease, backdrop-filter 0.3s ease;
}
.navbar.scrolled {
  background: rgba(10,10,10,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--color-border);
}
.nav-container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-6);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-logo { display: flex; align-items: center; gap: var(--space-2); }
.logo-text {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  color: var(--color-text-strong);
  letter-spacing: -0.02em;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  list-style: none;
}
.nav-links a {
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  transition: color 0.2s ease;
  cursor: pointer;
}
.nav-links a:hover { color: var(--color-text-strong); }

.nav-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--space-2);
}
.nav-hamburger span {
  display: block;
  width: 24px; height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  transition: all 0.25s ease;
}
.nav-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: calc(var(--z-nav) - 1);
}

@media (max-width: 768px) {
  .nav-hamburger { display: flex; }
  .nav-overlay { display: block; }
  .nav-links {
    position: fixed;
    top: var(--nav-height); right: 0;
    width: 260px; height: calc(100vh - var(--nav-height));
    background: var(--color-bg-secondary);
    border-left: 1px solid var(--color-border);
    flex-direction: column;
    align-items: flex-start;
    padding: var(--space-8) var(--space-6);
    gap: var(--space-6);
    transform: translateX(100%);
    transition: transform 0.3s var(--ease-out);
  }
  .nav-links.open { transform: translateX(0); }
  .nav-links a { font-size: 1.1rem; }
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
