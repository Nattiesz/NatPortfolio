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
            <span class="skill-name">{{ skill.name }}</span>
            <span class="tag" v-if="skill.category">{{ skill.category }}</span>
          </div>
          <div class="skill-bar-wrap">
            <div class="skill-bar">
              <div class="skill-fill" :style="{ width: skill.proficiency + '%' }" />
            </div>
            <span class="skill-pct">{{ skill.proficiency }}%</span>
          </div>
          <div class="skill-actions">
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

const skills = ref([])
const loading = ref(true)
const showForm = ref(false)
const editing = ref(null)
const form = ref({ name: '', category: '', proficiency: 80 })

onMounted(async () => {
  try { const res = await api.get('/skills'); skills.value = res.data }
  finally { loading.value = false }
})

function openForm(skill = null) {
  editing.value = skill
  form.value = skill ? { ...skill } : { name: '', category: '', proficiency: 80 }
  showForm.value = true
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
  } catch (err) { alert('Save failed') }
}

async function deleteSkill(id) {
  if (!confirm('Delete this skill?')) return
  await api.delete(`/skills/${id}`)
  skills.value = skills.value.filter(s => s.id !== id)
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
.skill-actions { display: flex; gap: var(--space-2); }
.action-btn { padding: var(--space-1) var(--space-3); font-size: 0.8125rem; }
.delete-btn { background: transparent; border: 1px solid rgba(239,68,68,0.3); color: #ef4444; }

.modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: var(--z-modal); }
.modal-box { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: var(--space-8); width: 90%; max-width: 420px; display: flex; flex-direction: column; gap: var(--space-5); }
.modal-box h3 { color: var(--color-text-strong); }
.range-input { width: 100%; accent-color: var(--color-accent); }
.modal-actions { display: flex; gap: var(--space-3); justify-content: flex-end; }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
