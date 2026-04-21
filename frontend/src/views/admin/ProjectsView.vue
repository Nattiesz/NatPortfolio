<template>
  <AdminLayout>
    <div class="admin-projects">
      <!-- Header -->
      <div class="page-header">
        <h2 class="page-title">Projects</h2>
        <RouterLink :to="`/${adminPath}/projects/new`" class="btn btn-primary">+ New Project</RouterLink>
      </div>

      <!-- Filter -->
      <div class="filter-bar">
        <input v-model="search" type="text" class="form-input" placeholder="Search projects..." style="max-width:280px" />
        <select v-model="filterStatus" class="form-select" style="max-width:160px">
          <option value="">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <!-- Table -->
      <div class="table-wrap">
        <div v-if="loading" class="skeleton" style="height:300px;border-radius:var(--radius-lg)" />

        <table v-else class="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Status</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="project in filtered" :key="project.id" class="table-row">
              <td>
                <div class="cell-title">
                  <div class="cell-cover" v-if="project.cover_image">
                    <img :src="project.cover_image" :alt="project.title" />
                  </div>
                  <span>{{ project.title }}</span>
                </div>
              </td>
              <td>
                <span class="tag" v-if="project.Category" :style="{ borderColor: project.Category.color + '40', color: project.Category.color }">
                  {{ project.Category.name }}
                </span>
              </td>
              <td><span class="cell-muted">{{ project.project_type || '—' }}</span></td>
              <td>
                <span class="status-badge" :class="project.is_published ? 'published' : 'draft'">
                  {{ project.is_published ? 'Published' : 'Draft' }}
                </span>
              </td>
              <td>
                <span v-if="project.is_featured" style="color:var(--color-accent)">★</span>
                <span v-else style="color:var(--color-text-faint)">☆</span>
              </td>
              <td>
                <div class="action-btns">
                  <RouterLink :to="`/${adminPath}/projects/${project.id}/edit`" class="btn btn-ghost action-btn">Edit</RouterLink>
                  <button class="btn action-btn delete-btn" @click="confirmDelete(project)">Delete</button>
                </div>
              </td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="6" class="empty-row">No projects found</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Delete confirm modal -->
      <Teleport to="body">
        <Transition name="modal">
          <div v-if="deleteTarget" class="confirm-backdrop" @click.self="deleteTarget = null">
            <div class="confirm-box anim-scale-in">
              <h3>Delete Project?</h3>
              <p>Are you sure you want to delete <strong>{{ deleteTarget.title }}</strong>? This cannot be undone.</p>
              <div class="confirm-actions">
                <button class="btn btn-ghost" @click="deleteTarget = null">Cancel</button>
                <button class="btn delete-btn-confirm" @click="handleDelete">Delete</button>
              </div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import api from '@/services/api'

const adminPath = import.meta.env.VITE_ADMIN_PATH || 'nat-studio'
const projects = ref([])
const loading = ref(true)
const search = ref('')
const filterStatus = ref('')
const deleteTarget = ref(null)

const filtered = computed(() => {
  return projects.value.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.value.toLowerCase())
    const matchStatus = !filterStatus.value ||
      (filterStatus.value === 'published' ? p.is_published : !p.is_published)
    return matchSearch && matchStatus
  })
})

onMounted(async () => {
  try {
    const res = await api.get('/projects/admin/all')
    projects.value = res.data
  } finally { loading.value = false }
})

function confirmDelete(project) { deleteTarget.value = project }

async function handleDelete() {
  if (!deleteTarget.value) return
  try {
    await api.delete(`/projects/${deleteTarget.value.id}`)
    projects.value = projects.value.filter(p => p.id !== deleteTarget.value.id)
    deleteTarget.value = null
  } catch (err) { alert('Failed to delete') }
}
</script>

<style scoped>
.admin-projects { display: flex; flex-direction: column; gap: var(--space-6); }
.page-header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3); }
.page-title { font-family: var(--font-serif); font-size: 1.75rem; color: var(--color-text-strong); font-style: italic; }
.filter-bar { display: flex; gap: var(--space-3); flex-wrap: wrap; }
.table-wrap { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); overflow: hidden; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  border-bottom: 1px solid var(--color-border);
}
.table-row { border-bottom: 1px solid var(--color-border); transition: background 0.15s ease; }
.table-row:last-child { border-bottom: none; }
.table-row:hover { background: var(--color-surface-hover); }
.data-table td { padding: var(--space-3) var(--space-4); font-size: 0.9rem; color: var(--color-text); vertical-align: middle; }
.cell-title { display: flex; align-items: center; gap: var(--space-3); }
.cell-cover { width: 40px; height: 30px; border-radius: var(--radius-sm); overflow: hidden; flex-shrink: 0; background: var(--color-surface-hover); }
.cell-cover img { width: 100%; height: 100%; object-fit: cover; }
.cell-muted { color: var(--color-text-muted); font-size: 0.8125rem; }
.status-badge {
  font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase;
  padding: 3px 10px; border-radius: var(--radius-full);
}
.published { background: rgba(16,185,129,0.15); color: #10b981; }
.draft { background: rgba(107,107,107,0.15); color: var(--color-text-muted); }
.action-btns { display: flex; gap: var(--space-2); }
.action-btn { padding: var(--space-1) var(--space-3); font-size: 0.8125rem; }
.delete-btn { background: transparent; border: 1px solid rgba(239,68,68,0.3); color: #ef4444; }
.delete-btn:hover { background: rgba(239,68,68,0.1); }
.empty-row { text-align: center; padding: var(--space-10); color: var(--color-text-muted); }

.confirm-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: var(--z-modal); }
.confirm-box {
  background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-xl);
  padding: var(--space-8); max-width: 420px; width: 90%;
  display: flex; flex-direction: column; gap: var(--space-4);
}
.confirm-box h3 { color: var(--color-text-strong); }
.confirm-box p { color: var(--color-text-muted); font-size: 0.9375rem; line-height: 1.6; }
.confirm-box strong { color: var(--color-text); }
.confirm-actions { display: flex; gap: var(--space-3); justify-content: flex-end; }
.delete-btn-confirm { background: #ef4444; color: white; border: none; padding: var(--space-2) var(--space-5); border-radius: var(--radius-full); cursor: pointer; font-weight: 500; }
.delete-btn-confirm:hover { background: #dc2626; }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
