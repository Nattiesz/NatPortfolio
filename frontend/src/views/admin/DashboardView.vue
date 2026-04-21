<template>
  <AdminLayout>
    <div class="dashboard">
      <!-- Stats cards -->
      <div class="stats-grid">
        <div class="stat-card" v-for="stat in stats" :key="stat.label">
          <span class="stat-icon">{{ stat.icon }}</span>
          <div>
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- Quick actions -->
      <div class="section-block">
        <h3 class="block-title">Quick Actions</h3>
        <div class="quick-actions">
          <RouterLink :to="`/${adminPath}/projects/new`" class="btn btn-primary">
            + Add New Project
          </RouterLink>
          <RouterLink :to="`/${adminPath}/media`" class="btn btn-ghost">
            Upload Media
          </RouterLink>
          <RouterLink :to="`/${adminPath}/profile`" class="btn btn-ghost">
            Edit Profile
          </RouterLink>
        </div>
      </div>

      <!-- Recent projects -->
      <div class="section-block">
        <h3 class="block-title">Recent Projects</h3>
        <div class="recent-list">
          <div v-if="loading" class="skeleton" style="height:48px;border-radius:8px;margin-bottom:8px;" v-for="i in 4" :key="i" />
          <div v-for="project in recentProjects" :key="project.id" class="recent-item">
            <div class="recent-info">
              <span class="recent-title">{{ project.title }}</span>
              <span class="tag" v-if="project.Category">{{ project.Category.name }}</span>
              <span class="recent-status" :class="project.is_published ? 'published' : 'draft'">
                {{ project.is_published ? 'Published' : 'Draft' }}
              </span>
            </div>
            <RouterLink :to="`/${adminPath}/projects/${project.id}/edit`" class="btn btn-ghost" style="padding:0.35rem 0.75rem;font-size:0.8rem">
              Edit
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import api from '@/services/api'

const adminPath = import.meta.env.VITE_ADMIN_PATH || 'nat-studio'
const loading = ref(true)
const recentProjects = ref([])
const stats = ref([
  { label: 'Total Projects', value: '—', icon: '◻' },
  { label: 'Published', value: '—', icon: '◉' },
  { label: 'Drafts', value: '—', icon: '◇' },
  { label: 'Categories', value: '—', icon: '◆' }
])

onMounted(async () => {
  try {
    const [projRes, catRes] = await Promise.all([
      api.get('/projects/admin/all'),
      api.get('/categories')
    ])
    const projects = projRes.data
    const cats = catRes.data

    recentProjects.value = projects.slice(0, 6)
    stats.value[0].value = projects.length
    stats.value[1].value = projects.filter(p => p.is_published).length
    stats.value[2].value = projects.filter(p => !p.is_published).length
    stats.value[3].value = cats.length
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.dashboard { display: flex; flex-direction: column; gap: var(--space-8); }
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: var(--space-4);
}
.stat-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-5) var(--space-5);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  transition: border-color 0.2s ease;
}
.stat-card:hover { border-color: var(--color-border-hover); }
.stat-icon { font-size: 1.5rem; color: var(--color-accent); }
.stat-value { font-size: 1.75rem; font-weight: 700; color: var(--color-text-strong); font-family: var(--font-serif); }
.stat-label { font-size: 0.8125rem; color: var(--color-text-muted); margin-top: 2px; }

.section-block { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-6); }
.block-title { font-size: 1rem; color: var(--color-text-strong); margin-bottom: var(--space-4); }
.quick-actions { display: flex; gap: var(--space-3); flex-wrap: wrap; }

.recent-list { display: flex; flex-direction: column; gap: var(--space-2); }
.recent-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  gap: var(--space-3);
  transition: border-color 0.2s ease;
}
.recent-item:hover { border-color: var(--color-border-hover); }
.recent-info { display: flex; align-items: center; gap: var(--space-3); flex-wrap: wrap; flex: 1; min-width: 0; }
.recent-title { font-size: 0.9375rem; color: var(--color-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.recent-status {
  font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
  padding: 2px 8px; border-radius: var(--radius-full);
}
.published { background: rgba(16,185,129,0.15); color: #10b981; }
.draft { background: rgba(107,107,107,0.15); color: var(--color-text-muted); }
</style>
