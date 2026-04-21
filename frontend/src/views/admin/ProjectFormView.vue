<template>
  <AdminLayout>
    <div class="project-form-page">
      <div class="page-header">
        <RouterLink :to="`/${adminPath}/projects`" class="back-link">← Back to Projects</RouterLink>
        <h2 class="page-title">{{ isEdit ? 'Edit Project' : 'New Project' }}</h2>
      </div>

      <form @submit.prevent="handleSubmit" class="project-form">
        <div class="form-grid">
          <!-- Left column: main info -->
          <div class="form-col">
            <div class="form-group">
              <label class="form-label">Title *</label>
              <input v-model="form.title" type="text" class="form-input" required placeholder="Project title" @input="autoSlug" />
            </div>
            <div class="form-group">
              <label class="form-label">Slug *</label>
              <input v-model="form.slug" type="text" class="form-input" required placeholder="project-slug" />
            </div>
            <div class="form-group">
              <label class="form-label">Tagline</label>
              <input v-model="form.tagline" type="text" class="form-input" placeholder="Short one-liner for the card" />
            </div>
            <div class="form-group">
              <label class="form-label">Description</label>
              <textarea v-model="form.description" class="form-textarea" placeholder="Full project description..." style="min-height:180px" />
            </div>
            <div class="form-group">
              <label class="form-label">Cover Image URL</label>
              <input v-model="form.cover_image" type="text" class="form-input" placeholder="https://... or /uploads/..." />
              <img v-if="form.cover_image" :src="form.cover_image" class="cover-preview" alt="Cover preview" />
            </div>
          </div>

          <!-- Right column: metadata -->
          <div class="form-col">
            <div class="form-group">
              <label class="form-label">Category</label>
              <select v-model="form.category_id" class="form-select">
                <option value="">— None —</option>
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
              </select>
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">Project Type</label>
                <input v-model="form.project_type" type="text" class="form-input" placeholder="e.g. Freelance" />
              </div>
              <div class="form-group">
                <label class="form-label">Client / Company</label>
                <input v-model="form.client" type="text" class="form-input" placeholder="Client name" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Role</label>
              <input v-model="form.role" type="text" class="form-input" placeholder="e.g. UI/UX Designer" />
            </div>
            <div class="form-group">
              <label class="form-label">Strategies</label>
              <input v-model="form.strategies" type="text" class="form-input" placeholder="e.g. UI/UX Design, Illustration" />
            </div>
            <div class="form-group">
              <label class="form-label">Tools Used</label>
              <input v-model="form.tools_used" type="text" class="form-input" placeholder="e.g. Figma, Procreate" />
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">Timeline Start</label>
                <input v-model="form.timeline_start" type="text" class="form-input" placeholder="e.g. Jan 2024" />
              </div>
              <div class="form-group">
                <label class="form-label">Timeline End</label>
                <input v-model="form.timeline_end" type="text" class="form-input" placeholder="e.g. Present" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">External URL</label>
              <input v-model="form.external_url" type="url" class="form-input" placeholder="https://..." />
            </div>

            <!-- Toggles -->
            <div class="toggle-row">
              <label class="toggle-label">
                <input type="checkbox" v-model="form.is_published" />
                <span>Published</span>
              </label>
              <label class="toggle-label">
                <input type="checkbox" v-model="form.is_featured" />
                <span>Featured</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Submit -->
        <div class="form-actions">
          <p v-if="error" style="color:#ef4444;font-size:0.875rem">{{ error }}</p>
          <p v-if="success" style="color:#10b981;font-size:0.875rem">{{ success }}</p>
          <div style="display:flex;gap:var(--space-3)">
            <RouterLink :to="`/${adminPath}/projects`" class="btn btn-ghost">Cancel</RouterLink>
            <button type="submit" class="btn btn-primary" :disabled="saving">
              {{ saving ? 'Saving...' : (isEdit ? 'Update Project' : 'Create Project') }}
            </button>
          </div>
        </div>
      </form>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import api from '@/services/api'

const route = useRoute()
const router = useRouter()
const adminPath = import.meta.env.VITE_ADMIN_PATH || 'nat-studio'
const isEdit = computed(() => !!route.params.id)

const categories = ref([])
const saving = ref(false)
const error = ref('')
const success = ref('')

const form = ref({
  title: '', slug: '', tagline: '', description: '', cover_image: '',
  category_id: '', project_type: '', client: '', company: '', role: '',
  strategies: '', tools_used: '', timeline_start: '', timeline_end: '',
  external_url: '', is_published: false, is_featured: false, sort_order: 0
})

function autoSlug() {
  if (!isEdit.value) {
    form.value.slug = form.value.title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()
  }
}

onMounted(async () => {
  const [catRes] = await Promise.all([ api.get('/categories') ])
  categories.value = catRes.data
  if (isEdit.value) {
    try {
      const res = await api.get(`/projects/admin/all`)
      const project = res.data.find(p => p.id === route.params.id)
      if (project) Object.assign(form.value, project)
    } catch {}
  }
})

async function handleSubmit() {
  saving.value = true; error.value = ''; success.value = ''
  try {
    if (isEdit.value) {
      await api.put(`/projects/${route.params.id}`, form.value)
      success.value = 'Project updated successfully!'
    } else {
      await api.post('/projects', form.value)
      success.value = 'Project created!'
      setTimeout(() => router.push(`/${adminPath}/projects`), 1200)
    }
  } catch (err) {
    error.value = err.response?.data?.error || 'Save failed'
  } finally { saving.value = false }
}
</script>

<style scoped>
.project-form-page { display: flex; flex-direction: column; gap: var(--space-6); }
.page-header { display: flex; flex-direction: column; gap: var(--space-2); }
.back-link { font-size: 0.875rem; color: var(--color-text-muted); transition: color 0.2s; }
.back-link:hover { color: var(--color-text); }
.page-title { font-family: var(--font-serif); font-size: 1.75rem; color: var(--color-text-strong); font-style: italic; }
.project-form { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-8); }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-8); margin-bottom: var(--space-8); }
.form-col { display: flex; flex-direction: column; }
.form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); }
.cover-preview { margin-top: var(--space-3); width: 100%; max-height: 180px; object-fit: cover; border-radius: var(--radius-md); border: 1px solid var(--color-border); }
.toggle-row { display: flex; gap: var(--space-6); }
.toggle-label { display: flex; align-items: center; gap: var(--space-2); cursor: pointer; font-size: 0.875rem; color: var(--color-text-muted); }
.toggle-label input[type=checkbox] { accent-color: var(--color-accent); width: 16px; height: 16px; }
.form-actions { border-top: 1px solid var(--color-border); padding-top: var(--space-6); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-4); }
@media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } }
</style>
