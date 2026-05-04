<template>
  <AdminLayout>
    <div class="categories-page">
      <div class="page-header">
        <h2 class="page-title">Categories</h2>
        <button class="btn btn-primary" @click="openForm()">+ Add Category</button>
      </div>

      <div class="cat-list">
        <div v-if="loading" v-for="i in 4" :key="i" class="skeleton" style="height:64px;border-radius:var(--radius-lg)" />
        <div v-for="cat in categories" :key="cat.id" class="cat-item">
          <div class="cat-color" :style="{ background: cat.color }" />
          <span class="cat-name">{{ cat.name }}</span>
          <span class="cat-slug tag">{{ cat.slug }}</span>
          <div class="cat-actions">
            <button class="btn btn-ghost action-btn" @click="openForm(cat)">Edit</button>
            <button class="btn action-btn delete-btn" @click="deleteCategory(cat.id)">✕</button>
          </div>
        </div>
      </div>

      <Teleport to="body">
        <Transition name="modal">
          <div v-if="showForm" class="modal-backdrop" @click.self="showForm = false">
            <div class="modal-box anim-scale-in">
              <h3>{{ editing ? 'Edit Category' : 'Add Category' }}</h3>
              <form @submit.prevent="saveCategory">
                <div class="form-group">
                  <label class="form-label">Name *</label>
                  <input v-model="form.name" class="form-input" required placeholder="e.g. UI/UX Design" @input="autoSlug" />
                </div>
                <div class="form-group">
                  <label class="form-label">Slug *</label>
                  <input v-model="form.slug" class="form-input" required placeholder="ui-ux" />
                </div>
                <div class="form-group">
                  <label class="form-label">Accent Color</label>
                  <div style="display:flex;gap:var(--space-3);align-items:center">
                    <input v-model="form.color" type="color" style="width:48px;height:36px;border:none;background:none;cursor:pointer" />
                    <input v-model="form.color" class="form-input" placeholder="#6366f1" style="flex:1" />
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Sort Order</label>
                  <input v-model.number="form.sort_order" type="number" class="form-input" />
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

const categories = ref([])
const loading = ref(true)
const showForm = ref(false)
const editing = ref(null)
const form = ref({ name: '', slug: '', color: '#6366f1', sort_order: 0 })

onMounted(async () => {
  try { const res = await api.get('/categories'); categories.value = res.data }
  finally { loading.value = false }
})

function autoSlug() {
  if (!editing.value) {
    form.value.slug = form.value.name.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-')
  }
}

function openForm(cat = null) {
  editing.value = cat
  form.value = cat ? { ...cat } : { name: '', slug: '', color: '#6366f1', sort_order: 0 }
  showForm.value = true
}

async function saveCategory() {
  try {
    if (editing.value) {
      const res = await api.put(`/categories/${editing.value.id}`, form.value)
      const idx = categories.value.findIndex(c => c.id === editing.value.id)
      if (idx > -1) categories.value[idx] = res.data
    } else {
      const res = await api.post('/categories', form.value)
      categories.value.push(res.data)
    }
    showForm.value = false
    Swal.fire({ icon: 'success', title: 'Success', text: 'Category saved successfully', timer: 1500, showConfirmButton: false })
  } catch { Swal.fire({ icon: 'error', title: 'Error', text: 'Save failed' }) }
}

async function deleteCategory(id) {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: "Delete this category?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Yes, delete it!'
  })
  if (!result.isConfirmed) return
  
  try {
    await api.delete(`/categories/${id}`)
    categories.value = categories.value.filter(c => c.id !== id)
    Swal.fire('Deleted!', 'Category has been deleted.', 'success')
  } catch {
    Swal.fire('Error', 'Failed to delete category', 'error')
  }
}
</script>

<style scoped>
.categories-page { display: flex; flex-direction: column; gap: var(--space-6); }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title { font-family: var(--font-serif); font-size: 1.75rem; color: var(--color-text-strong); font-style: italic; }
.cat-list { display: flex; flex-direction: column; gap: var(--space-2); }
.cat-item { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-4) var(--space-5); display: flex; align-items: center; gap: var(--space-4); transition: border-color 0.2s; }
.cat-item:hover { border-color: var(--color-border-hover); }
.cat-color { width: 14px; height: 14px; border-radius: 50%; flex-shrink: 0; }
.cat-name { font-weight: 600; color: var(--color-text); flex: 1; }
.cat-slug { font-family: monospace; font-size: 0.75rem; }
.cat-actions { display: flex; gap: var(--space-2); }
.action-btn { padding: var(--space-1) var(--space-3); font-size: 0.8125rem; }
.delete-btn { background: transparent; border: 1px solid rgba(239,68,68,0.3); color: #ef4444; }
.modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: var(--z-modal); }
.modal-box { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: var(--space-8); width: 90%; max-width: 420px; display: flex; flex-direction: column; gap: var(--space-5); }
.modal-box h3 { color: var(--color-text-strong); }
.modal-actions { display: flex; gap: var(--space-3); justify-content: flex-end; }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
