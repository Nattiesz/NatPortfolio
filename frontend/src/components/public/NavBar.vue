<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-container">
      <!-- Logo -->
      <RouterLink to="/" class="nav-logo">
        <img :src="currentLogo" alt="Pornpan" class="logo-img" />
      </RouterLink>

      <div class="nav-actions">
        <!-- Desktop Nav -->
        <ul class="nav-links" :class="{ open: menuOpen }">
          <li><a href="#work" @click.prevent="scrollTo('work')">Work</a></li>
          <li><a href="#about" @click.prevent="scrollTo('about')">About</a></li>
          <li v-if="hasSkills"><a href="#skills" @click.prevent="scrollTo('skills')">Expertise</a></li>
          <li><a href="#contact" @click.prevent="scrollTo('contact')">Contact</a></li>
          <li v-if="profile?.resume_url">
            <a :href="profile.resume_url" target="_blank" rel="noopener" @click="closeMenu">Resume</a>
          </li>
        </ul>

        <!-- Theme Toggle removed temporarily -->

        <!-- Hamburger (mobile) -->
        <button class="nav-hamburger" @click="toggleMenu" :aria-expanded="menuOpen" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>

  <!-- Mobile overlay -->
  <Transition name="fade">
    <div v-if="menuOpen" class="nav-overlay" @click="closeMenu" />
  </Transition>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import api from '@/services/api'

defineProps({ profile: Object })

const { theme, toggleTheme } = useTheme()
const currentLogo = computed(() => theme.value === 'dark' ? '/logo_dark.png' : '/logo_light.png')
const isScrolled = ref(false)
const menuOpen = ref(false)
const hasSkills = ref(false)

function onScroll() { isScrolled.value = window.scrollY > 40 }
function toggleMenu() { menuOpen.value = !menuOpen.value }
function closeMenu() { menuOpen.value = false }

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
  closeMenu()
}

onMounted(async () => {
  window.addEventListener('scroll', onScroll)
  try {
    const res = await api.get('/skills?public=true')
    hasSkills.value = res.data.length > 0
  } catch {}
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: var(--nav-height);
  z-index: var(--z-nav);
  transition: background 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease;
}
.navbar.scrolled {
  background: var(--color-bg);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--color-border);
}
.nav-container {
  padding: 0 var(--space-8);
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-logo { display: flex; align-items: center; }
.logo-img {
  height: 32px;
  width: auto;
  object-fit: contain;
  transition: transform 0.3s var(--ease-out);
}
.nav-logo:hover .logo-img {
  transform: scale(1.05);
}
.nav-actions {
  display: flex;
  align-items: center;
  gap: var(--space-8);
}
.nav-links {
  display: flex;
  align-items: center;
  gap: var(--space-8);
  list-style: none;
}
.nav-links a {
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  transition: color 0.2s ease;
  cursor: pointer;
}
.nav-links a:hover { color: var(--color-text-strong); }

.theme-toggle {
  background: none;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-2);
  transition: color 0.2s ease, transform 0.2s ease;
}
.theme-toggle:hover {
  color: var(--color-text-strong);
  transform: rotate(15deg);
}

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
  width: 20px; height: 1.5px;
  background: var(--color-text-strong);
  border-radius: 2px;
  transition: all 0.25s ease;
}
.nav-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.2);
  backdrop-filter: blur(4px);
  z-index: calc(var(--z-nav) - 1);
}

@media (max-width: 768px) {
  .nav-container { padding: 0 var(--space-6); }
  .nav-hamburger { display: flex; }
  .nav-overlay { display: block; }
  .nav-links {
    position: fixed;
    top: 0; right: 0;
    width: 280px; height: 100vh;
    background: var(--color-bg);
    border-left: 1px solid var(--color-border);
    flex-direction: column;
    align-items: flex-start;
    padding: var(--space-24) var(--space-8);
    gap: var(--space-6);
    transform: translateX(100%);
    transition: transform 0.4s var(--ease-out);
    box-shadow: var(--shadow-lg);
  }
  .nav-links.open { transform: translateX(0); }
  .nav-links a { font-size: 1.25rem; text-transform: none; font-weight: 700; color: var(--color-text-strong); }
}
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
