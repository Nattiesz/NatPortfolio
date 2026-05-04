<template>
  <AdminLayout>
    <div class="skills-page">
      <div class="page-header">
        <h2 class="page-title">Skills & Tools</h2>
        <button class="btn btn-primary" @click="openForm()">+ Add Skill</button>
      </div>

      <div class="skills-grid">
        <div v-if="loading" v-for="i in 8" :key="i" class="skeleton" style="height:80px;border-radius:var(--radius-lg)" />
        <div v-for="skill in skills" :key="skill.id" class="skill-item">
          <div class="skill-info">
            <span class="skill-name">
              {{ skill.name }} 
              <span v-if="!skill.status_active" class="badge-inactive">Inactive</span>
            </span>
            <span class="tag" v-if="skill.category">{{ skill.category }}</span>
          </div>
          <div class="skill-bar-wrap">
            <div class="skill-bar">
              <div class="skill-fill" :style="{ width: skill.proficiency + '%' }" />
            </div>
            <span class="skill-pct">{{ skill.proficiency }}%</span>
          </div>
          <div class="skill-actions">
            <button class="btn btn-ghost action-btn" @click="toggleStatus(skill)" :title="skill.status_active ? 'Hide on website' : 'Show on website'">
              <svg v-if="skill.status_active" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity: 0.5;">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            </button>
            <button class="btn btn-ghost action-btn" @click="openForm(skill)">Edit</button>
            <button class="btn action-btn delete-btn" @click="deleteSkill(skill.id)">✕</button>
          </div>
        </div>
      </div>

      <!-- Form Modal -->
      <Teleport to="body">
        <Transition name="modal">
          <div v-if="showForm" class="modal-backdrop" @click.self="showForm = false">
            <div class="modal-box anim-scale-in">
              <h3>{{ editing ? 'Edit Skill' : 'Add Skill' }}</h3>
              <form @submit.prevent="saveSkill">
                <div class="form-group">
                  <label class="form-label">Name *</label>
                  <input v-model="form.name" class="form-input" required placeholder="e.g. Figma" />
                </div>
                <div class="form-group">
                  <label class="form-label">Category</label>
                  <input v-model="form.category" class="form-input" placeholder="e.g. Design, Development" />
                </div>
                <div class="form-group">
                  <label class="form-label">Proficiency ({{ form.proficiency }}%)</label>
                  <input v-model.number="form.proficiency" type="range" min="0" max="100" class="range-input" />
                </div>
                <div class="modal-actions">
                  <button type="button" class="btn btn-ghost" @click="showForm = false">Cancel</button>
                  <button type="submit" class="btn btn-primary">{{ editing ? 'Update' : 'Add' }}</button>
                </div>
              </form>
            </div>
          </div>
        </Transition>
      </Teleport>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import api from '@/services/api'
import Swal from 'sweetalert2'

const skills = ref([])
const loading = ref(true)
const showForm = ref(false)
const editing = ref(null)
const form = ref({ name: '', category: '', proficiency: 80, status_active: true })

onMounted(async () => {
  try { const res = await api.get('/skills'); skills.value = res.data }
  finally { loading.value = false }
})

function openForm(skill = null) {
  editing.value = skill
  form.value = skill ? { ...skill } : { name: '', category: '', proficiency: 80, status_active: true }
  showForm.value = true
}

async function toggleStatus(skill) {
  try {
    const updated = { ...skill, status_active: !skill.status_active }
    const res = await api.put(`/skills/${skill.id}`, updated)
    const idx = skills.value.findIndex(s => s.id === skill.id)
    if (idx > -1) skills.value[idx] = res.data
  } catch (err) {
    Swal.fire('Error', 'Failed to toggle visibility', 'error')
  }
}

async function saveSkill() {
  try {
    if (editing.value) {
      const res = await api.put(`/skills/${editing.value.id}`, form.value)
      const idx = skills.value.findIndex(s => s.id === editing.value.id)
      if (idx > -1) skills.value[idx] = res.data
    } else {
      const res = await api.post('/skills', form.value)
      skills.value.push(res.data)
    }
    showForm.value = false
    Swal.fire({ icon: 'success', title: 'Success', text: 'Skill saved successfully', timer: 1500, showConfirmButton: false })
  } catch (err) { Swal.fire('Error', 'Save failed', 'error') }
}

async function deleteSkill(id) {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: "Delete this skill?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Yes, delete it!'
  })
  if (!result.isConfirmed) return
  
  try {
    await api.delete(`/skills/${id}`)
    skills.value = skills.value.filter(s => s.id !== id)
    Swal.fire('Deleted!', 'Skill has been deleted.', 'success')
  } catch {
    Swal.fire('Error', 'Failed to delete skill', 'error')
  }
}
</script>

<style scoped>
.skills-page { display: flex; flex-direction: column; gap: var(--space-6); }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title { font-family: var(--font-serif); font-size: 1.75rem; color: var(--color-text-strong); font-style: italic; }
.skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-3); }
.skill-item {
  background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg);
  padding: var(--space-4) var(--space-5); display: flex; flex-direction: column; gap: var(--space-3);
  transition: border-color 0.2s ease;
}
.skill-item:hover { border-color: var(--color-border-hover); }
.skill-info { display: flex; align-items: center; gap: var(--space-3); }
.skill-name { font-weight: 600; color: var(--color-text); flex: 1; }
.skill-bar-wrap { display: flex; align-items: center; gap: var(--space-3); }
.skill-bar { flex: 1; height: 4px; background: var(--color-surface-hover); border-radius: 2px; overflow: hidden; }
.skill-fill { height: 100%; background: var(--color-accent); border-radius: 2px; transition: width 0.5s var(--ease-out); }
.skill-pct { font-size: 0.8125rem; color: var(--color-text-muted); width: 36px; text-align: right; }
.skill-actions { display: flex; gap: var(--space-2); align-items: center; }
.action-btn { padding: var(--space-1) var(--space-2); font-size: 0.8125rem; display: flex; align-items: center; justify-content: center; }
.delete-btn { background: transparent; border: 1px solid rgba(239,68,68,0.3); color: #ef4444; }
.badge-inactive { font-size: 0.65rem; background: var(--color-surface-hover); color: var(--color-text-muted); padding: 2px 6px; border-radius: 4px; margin-left: 6px; vertical-align: middle; }

.modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: var(--z-modal); }
.modal-box { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: var(--space-8); width: 90%; max-width: 420px; display: flex; flex-direction: column; gap: var(--space-5); }
.modal-box h3 { color: var(--color-text-strong); }
.range-input { width: 100%; accent-color: var(--color-accent); }
.modal-actions { display: flex; gap: var(--space-3); justify-content: flex-end; }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
