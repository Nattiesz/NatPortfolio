<template>
  <AdminLayout>
    <div class="media-page">
      <div class="page-header">
        <h2 class="page-title">Media Library</h2>
        <label class="btn btn-primary" for="file-upload">+ Upload Files</label>
        <input id="file-upload" type="file" multiple accept="image/*,.pdf" @change="handleUpload" style="display:none" />
      </div>

      <!-- Upload progress -->
      <div v-if="uploading" class="upload-progress">
        <div class="progress-bar"><div class="progress-fill" :style="{ width: uploadPct + '%' }" /></div>
        <span>Uploading {{ uploadPct }}%...</span>
      </div>

      <!-- Media grid -->
      <div class="media-grid">
        <div v-if="loading" v-for="i in 12" :key="i" class="skeleton media-skeleton" />
        <div v-for="item in media" :key="item.id" class="media-item" @click="selectItem(item)" :class="{ selected: selected?.id === item.id }">
          <div class="media-thumb">
            <img v-if="item.mimetype.startsWith('image/')" :src="item.url" :alt="item.original_name" />
            <div v-else class="pdf-thumb">PDF</div>
          </div>
          <div class="media-info">
            <span class="media-name">{{ item.original_name }}</span>
            <span class="media-size">{{ formatSize(item.size) }}</span>
          </div>
          <div class="media-actions">
            <button class="btn btn-ghost action-btn" @click.stop="copyUrl(item.url)">Copy URL</button>
            <button class="btn action-btn delete-btn" @click.stop="deleteItem(item.id)">✕</button>
          </div>
        </div>
      </div>

      <p v-if="!loading && media.length === 0" class="empty-state">No media uploaded yet. Start by uploading files above.</p>

      <!-- Selected detail panel -->
      <Teleport to="body">
        <Transition name="modal">
          <div v-if="selected" class="detail-panel" @click.self="selected = null">
            <div class="detail-box anim-scale-in">
              <button class="modal-close" @click="selected = null">✕</button>
              <img v-if="selected.mimetype.startsWith('image/')" :src="selected.url" :alt="selected.original_name" class="detail-img" />
              <div class="detail-info">
                <div class="detail-row"><span>Filename:</span><span>{{ selected.original_name }}</span></div>
                <div class="detail-row"><span>Size:</span><span>{{ formatSize(selected.size) }}</span></div>
                <div class="detail-row"><span>Type:</span><span>{{ selected.mimetype }}</span></div>
                <div class="detail-url">
                  <input :value="selected.url" class="form-input" readonly />
                  <button class="btn btn-primary" @click="copyUrl(selected.url)">Copy</button>
                </div>
              </div>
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

const media = ref([])
const loading = ref(true)
const selected = ref(null)
const uploading = ref(false)
const uploadPct = ref(0)

onMounted(async () => {
  try { const res = await api.get('/media'); media.value = res.data }
  finally { loading.value = false }
})

async function handleUpload(e) {
  const files = Array.from(e.target.files)
  if (!files.length) return
  uploading.value = true; uploadPct.value = 0

  for (let i = 0; i < files.length; i++) {
    const fd = new FormData()
    fd.append('file', files[i])
    try {
      const res = await api.post('/media/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (p) => { uploadPct.value = Math.round((p.loaded / p.total) * 100) }
      })
      media.value.unshift(res.data)
    } catch {}
    uploadPct.value = Math.round(((i + 1) / files.length) * 100)
  }
  uploading.value = false
  e.target.value = ''
}

function selectItem(item) { selected.value = item }

async function deleteItem(id) {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: "Delete this file?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#6b7280',
    confirmButtonText: 'Yes, delete it!'
  })
  if (!result.isConfirmed) return
  
  try {
    await api.delete(`/media/${id}`)
    media.value = media.value.filter(m => m.id !== id)
    if (selected.value?.id === id) selected.value = null
    Swal.fire('Deleted!', 'File has been deleted.', 'success')
  } catch {
    Swal.fire('Error', 'Failed to delete file', 'error')
  }
}

function copyUrl(url) {
  navigator.clipboard.writeText(url)
  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title: 'URL copied to clipboard!',
    showConfirmButton: false,
    timer: 2000
  })
}

function formatSize(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}
</script>

<style scoped>
.media-page { display: flex; flex-direction: column; gap: var(--space-6); }
.page-header { display: flex; align-items: center; gap: var(--space-3); flex-wrap: wrap; }
.page-title { font-family: var(--font-serif); font-size: 1.75rem; color: var(--color-text-strong); font-style: italic; flex: 1; }
.upload-progress { display: flex; align-items: center; gap: var(--space-4); }
.progress-bar { flex: 1; height: 4px; background: var(--color-surface-hover); border-radius: 2px; overflow: hidden; max-width: 300px; }
.progress-fill { height: 100%; background: var(--color-accent); border-radius: 2px; transition: width 0.2s ease; }
.media-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: var(--space-3); }
.media-skeleton { height: 200px; border-radius: var(--radius-lg); }
.media-item {
  background: var(--color-surface); border: 2px solid var(--color-border); border-radius: var(--radius-lg);
  overflow: hidden; cursor: pointer; transition: all 0.2s ease;
  display: flex; flex-direction: column;
}
.media-item:hover { border-color: var(--color-border-hover); transform: translateY(-2px); }
.media-item.selected { border-color: var(--color-accent); }
.media-thumb { aspect-ratio: 1; overflow: hidden; background: var(--color-surface-hover); }
.media-thumb img { width: 100%; height: 100%; object-fit: cover; }
.pdf-thumb { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-weight: 700; color: var(--color-text-muted); font-size: 1.5rem; }
.media-info { padding: var(--space-3); border-top: 1px solid var(--color-border); }
.media-name { display: block; font-size: 0.8125rem; color: var(--color-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.media-size { font-size: 0.75rem; color: var(--color-text-muted); }
.media-actions { display: flex; gap: var(--space-2); padding: var(--space-2) var(--space-3); border-top: 1px solid var(--color-border); }
.action-btn { padding: 3px 10px; font-size: 0.75rem; flex: 1; justify-content: center; }
.delete-btn { background: transparent; border: 1px solid rgba(239,68,68,0.3); color: #ef4444; flex: 0; }
.empty-state { text-align: center; color: var(--color-text-muted); padding: var(--space-16); }

.detail-panel { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: var(--z-modal); }
.detail-box { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: var(--space-6); width: 90%; max-width: 540px; position: relative; display: flex; flex-direction: column; gap: var(--space-4); }
.modal-close { position: absolute; top: var(--space-4); right: var(--space-4); background: var(--color-surface-hover); border: 1px solid var(--color-border); border-radius: 50%; width: 32px; height: 32px; cursor: pointer; color: var(--color-text); display: flex; align-items: center; justify-content: center; }
.detail-img { width: 100%; max-height: 300px; object-fit: contain; border-radius: var(--radius-md); background: var(--color-surface-hover); }
.detail-info { display: flex; flex-direction: column; gap: var(--space-3); }
.detail-row { display: flex; gap: var(--space-4); font-size: 0.875rem; }
.detail-row span:first-child { color: var(--color-text-muted); width: 80px; flex-shrink: 0; }
.detail-row span:last-child { color: var(--color-text); }
.detail-url { display: flex; gap: var(--space-2); }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
