<template>
  <div class="admin-layout">
    <!-- Sidebar -->
    <aside class="admin-sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <RouterLink :to="`/${adminPath}/dashboard`" class="sidebar-logo">
          <span class="logo-mark">✦</span>
          <span class="logo-name" v-show="!sidebarCollapsed">Admin</span>
        </RouterLink>
        <button class="sidebar-toggle" @click="sidebarCollapsed = !sidebarCollapsed" title="Toggle sidebar">
          {{ sidebarCollapsed ? '→' : '←' }}
        </button>
      </div>

      <nav class="sidebar-nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="item.to"
          class="nav-item"
          :title="item.label"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label" v-show="!sidebarCollapsed">{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="sidebar-footer">
        <a href="/" target="_blank" class="nav-item" title="View Site">
          <span class="nav-icon">🌐</span>
          <span class="nav-label" v-show="!sidebarCollapsed">View Site</span>
        </a>
        <button class="nav-item logout-btn" @click="handleLogout" title="Logout">
          <span class="nav-icon">↩</span>
          <span class="nav-label" v-show="!sidebarCollapsed">Logout</span>
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="admin-main">
      <!-- Top bar -->
      <header class="admin-topbar">
        <h2 class="topbar-title">{{ pageTitle }}</h2>
        <div class="topbar-user">
          <span class="user-badge">{{ authStore.user?.username }}</span>
        </div>
      </header>
      <div class="admin-content">
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const adminPath = import.meta.env.VITE_ADMIN_PATH || 'nat-studio'
const sidebarCollapsed = ref(false)

const navItems = [
  { name: 'Dashboard', label: 'Dashboard', icon: '◈', to: `/${adminPath}/dashboard` },
  { name: 'Projects', label: 'Projects', icon: '◻', to: `/${adminPath}/projects` },
  { name: 'Categories', label: 'Categories', icon: '◆', to: `/${adminPath}/categories` },
  { name: 'Skills', label: 'Skills', icon: '◇', to: `/${adminPath}/skills` },
  { name: 'Profile', label: 'Profile', icon: '◉', to: `/${adminPath}/profile` },
  { name: 'Media', label: 'Media Library', icon: '◧', to: `/${adminPath}/media` }
]

const pageTitle = computed(() => route.name || 'Dashboard')

async function handleLogout() {
  await authStore.logout()
  router.push(`/${adminPath}/login`)
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: var(--color-bg-admin);
}

/* ── Sidebar ─────────────────────────────────────────────────────────────── */
.admin-sidebar {
  width: 240px;
  min-height: 100vh;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  transition: width 0.25s var(--ease-out);
  position: sticky;
  top: 0;
  height: 100vh;
}
.admin-sidebar.collapsed { width: 64px; }

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-5) var(--space-4);
  border-bottom: 1px solid var(--color-border);
  min-height: var(--nav-height);
}
.sidebar-logo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  text-decoration: none;
}
.logo-mark { font-size: 1.25rem; color: var(--color-accent); }
.logo-name { font-family: var(--font-serif); font-size: 1.1rem; color: var(--color-text-strong); font-style: italic; white-space: nowrap; }

.sidebar-toggle {
  background: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  width: 28px; height: 28px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  font-size: 0.75rem;
  flex-shrink: 0;
  transition: all 0.2s ease;
}
.sidebar-toggle:hover { border-color: var(--color-border-hover); color: var(--color-text); }

.sidebar-nav {
  flex: 1;
  padding: var(--space-4) var(--space-2);
  display: flex;
  flex-direction: column;
  gap: 2px;
  overflow-y: auto;
}
.sidebar-footer {
  padding: var(--space-4) var(--space-2);
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  color: var(--color-text-muted);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  background: none;
  border: none;
  width: 100%;
  transition: all 0.2s ease;
  white-space: nowrap;
}
.nav-item:hover { background: var(--color-surface-hover); color: var(--color-text); }
.nav-item.router-link-active { background: var(--color-accent-soft); color: var(--color-accent); }
.nav-icon { font-size: 1rem; flex-shrink: 0; width: 20px; text-align: center; }
.logout-btn { text-align: left; }

/* ── Main ────────────────────────────────────────────────────────────────── */
.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.admin-topbar {
  position: sticky;
  top: 0;
  z-index: 10;
  height: var(--nav-height);
  background: var(--color-bg-admin);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-6);
}
.topbar-title { font-size: 1.1rem; color: var(--color-text-strong); font-family: var(--font-serif); font-style: italic; }
.user-badge {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-full);
}
.admin-content { padding: var(--space-8) var(--space-6); flex: 1; }

@media (max-width: 768px) {
  .admin-sidebar { width: 64px; }
  .logo-name, .nav-label { display: none !important; }
}
</style>
