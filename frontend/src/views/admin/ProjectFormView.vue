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
              <label class="form-label">Content Blocks</label>
              <div class="content-builder">
                <!-- Block list -->
                <div v-for="(block, index) in contentBlocks" :key="index" class="content-block">
                  <div class="block-header">
                    <span class="block-type">{{ block.type.toUpperCase() }}</span>
                    <div class="block-actions">
                      <button type="button" @click="moveBlockUp(index)" :disabled="index === 0">↑</button>
                      <button type="button" @click="moveBlockDown(index)" :disabled="index === contentBlocks.length - 1">↓</button>
                      <button type="button" class="btn-delete-block" @click="removeBlock(index)">✕</button>
                    </div>
                  </div>
                  <div class="block-body">
                    <template v-if="block.type === 'text'">
                      <div class="quill-container">
                        <QuillEditor v-model:content="block.content" contentType="html" theme="snow" />
                      </div>
                    </template>
                    <template v-else-if="block.type === 'image'">
                      <div class="image-upload-wrapper">
                        <input type="file" accept="image/*" @change="e => uploadBlockImage(e, block)" class="file-input" />
                        <div v-if="block.uploading" class="uploading-text">Uploading...</div>
                        <a v-if="block.url" href="#" @click.prevent="previewImageUrl = block.url" class="preview-link" style="display:block; margin-top:12px; max-height:300px;">
                          <img :src="block.url" class="block-preview-img" style="margin-top:0; width:100%; height:100%; object-fit:contain;" />
                          <div class="preview-hover">View Full Size</div>
                        </a>
                        <input type="text" v-model="block.url" class="form-input" placeholder="Or enter image URL" style="margin-top: 8px;" />
                      </div>
                    </template>
                    <template v-else-if="block.type === 'video'">
                      <div class="video-upload-wrapper">
                        <input type="file" accept="video/*" @change="e => uploadBlockVideo(e, block)" class="file-input" />
                        <div v-if="block.uploading" class="uploading-text">Uploading video...</div>
                        
                        <div v-if="block.url" class="video-preview-wrapper" style="margin-top: 12px; position: relative; padding-bottom: 56.25%; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border);">
                          <iframe v-if="isEmbedUrl(block.url)" :src="embedUrl(block.url)" frameborder="0" allowfullscreen style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"></iframe>
                          <video v-else controls :src="block.url" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: #000;"></video>
                        </div>
                        
                        <input type="text" v-model="block.url" class="form-input" placeholder="Or enter YouTube / Vimeo / Direct Video URL" style="margin-top: 8px;" />
                      </div>
                    </template>
                    <template v-else-if="block.type === 'stats'">
                      <div class="stats-builder">
                        <div v-for="(stat, sIdx) in block.items || []" :key="sIdx" class="stat-item-edit">
                          <input type="text" v-model="stat.value" class="form-input" placeholder="Number (e.g. 1M+)" style="flex:1" />
                          <input type="text" v-model="stat.label" class="form-input" placeholder="Label (e.g. Downloads)" style="flex:2" />
                          <button type="button" class="btn-delete-block" @click="block.items.splice(sIdx, 1)">✕</button>
                        </div>
                        <button type="button" class="btn btn-ghost" style="margin-top: 12px;" @click="if(!block.items) block.items=[]; block.items.push({value:'', label:''})">+ Add Stat Item</button>
                      </div>
                    </template>
                  </div>
                </div>
                <!-- Add buttons -->
                <div class="add-block-actions">
                  <button type="button" class="btn btn-ghost" @click="addBlock('text')">+ Add Text</button>
                  <button type="button" class="btn btn-ghost" @click="addBlock('image')">+ Add Image</button>
                  <button type="button" class="btn btn-ghost" @click="addBlock('video')">+ Add Video</button>
                  <button type="button" class="btn btn-ghost" @click="addBlock('stats')">+ Add Analytics/Stats</button>
                </div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Cover Image</label>
              <div class="image-upload-wrapper">
                <input type="file" accept="image/*" @change="uploadCoverImage" class="file-input" />
                <div v-if="uploadingCover" class="uploading-text">Uploading cover...</div>
                
                <a v-if="form.cover_image" href="#" @click.prevent="previewImageUrl = form.cover_image" class="preview-link">
                  <img :src="form.cover_image" class="cover-preview" alt="Cover preview" />
                  <div class="preview-hover">View Full Size</div>
                </a>
                
                <input v-model="form.cover_image" type="text" class="form-input" placeholder="Or enter image URL..." style="margin-top: 8px;" />
              </div>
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

    <!-- Image Preview Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="previewImageUrl" class="image-preview-modal" @click.self="previewImageUrl = null">
          <button class="modal-close-btn" @click="previewImageUrl = null">✕</button>
          <img :src="previewImageUrl" alt="Full Preview" class="preview-modal-img" />
        </div>
      </Transition>
    </Teleport>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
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
const uploadingCover = ref(false)
const previewImageUrl = ref(null)

const form = ref({
  title: '', slug: '', tagline: '', description: '', cover_image: '',
  category_id: '', project_type: '', client: '', company: '', role: '',
  strategies: '', tools_used: '', timeline_start: '', timeline_end: '',
  external_url: '', is_published: false, is_featured: false, sort_order: 0
})

const contentBlocks = ref([])

function autoSlug() {
  if (!isEdit.value) {
    form.value.slug = form.value.title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim()
  }
}

function addBlock(type) { 
  if (type === 'stats') {
    contentBlocks.value.push({ type, items: [{value:'', label:''}] })
  } else {
    contentBlocks.value.push({ type, content: '', url: '' }) 
  }
}
function removeBlock(index) { contentBlocks.value.splice(index, 1) }
function moveBlockUp(index) {
  if (index === 0) return
  const temp = contentBlocks.value[index]
  contentBlocks.value[index] = contentBlocks.value[index-1]
  contentBlocks.value[index-1] = temp
}
function moveBlockDown(index) {
  if (index === contentBlocks.value.length - 1) return
  const temp = contentBlocks.value[index]
  contentBlocks.value[index] = contentBlocks.value[index+1]
  contentBlocks.value[index+1] = temp
}

async function uploadBlockImage(e, block) {
  const file = e.target.files[0]
  if (!file) return
  block.uploading = true
  const fd = new FormData()
  fd.append('file', file)
  try {
    const res = await api.post('/media/upload', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    block.url = res.data.url
  } catch(err) {
    console.error('Upload failed', err)
  } finally {
    block.uploading = false
    e.target.value = ''
  }
}

async function uploadBlockVideo(e, block) {
  const file = e.target.files[0]
  if (!file) return
  block.uploading = true
  const fd = new FormData()
  fd.append('file', file)
  try {
    const res = await api.post('/media/upload', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    block.url = res.data.url
  } catch(err) {
    console.error('Upload failed', err)
  } finally {
    block.uploading = false
    e.target.value = ''
  }
}

function isEmbedUrl(url) {
  if (!url) return false
  return url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com')
}

function embedUrl(url) {
  if (!url) return ''
  let finalUrl = url
  const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`
  
  const vimeoMatch = url.match(/vimeo\.com\/(?:.*#|.*\/videos\/)?([0-9]+)/)
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`
  
  return finalUrl
}

async function uploadCoverImage(e) {
  const file = e.target.files[0]
  if (!file) return
  uploadingCover.value = true
  const fd = new FormData()
  fd.append('file', file)
  try {
    const res = await api.post('/media/upload', fd, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    form.value.cover_image = res.data.url
  } catch(err) {
    console.error('Upload failed', err)
  } finally {
    uploadingCover.value = false
    e.target.value = ''
  }
}

onMounted(async () => {
  const [catRes] = await Promise.all([ api.get('/categories') ])
  categories.value = catRes.data
  if (isEdit.value) {
    try {
      const res = await api.get(`/projects/admin/all`)
      const project = res.data.find(p => p.id.toString() === route.params.id.toString())
      if (project) {
        Object.assign(form.value, project)
        if (!form.value.category_id) form.value.category_id = ''
        
        if (project.description) {
           try {
              const parsed = JSON.parse(project.description)
              if (Array.isArray(parsed)) contentBlocks.value = parsed
              else contentBlocks.value = [{ type: 'text', content: project.description }]
           } catch(e) {
              contentBlocks.value = [{ type: 'text', content: project.description }]
           }
        }
      }
    } catch {}
  }
})

async function handleSubmit() {
  saving.value = true; error.value = ''; success.value = ''
  
  // Format data before saving
  const payload = { ...form.value }
  if (payload.category_id === '') payload.category_id = null
  payload.description = JSON.stringify(contentBlocks.value)
  
  try {
    if (isEdit.value) {
      await api.put(`/projects/${route.params.id}`, payload)
      success.value = 'Project updated successfully!'
    } else {
      await api.post('/projects', payload)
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
.preview-link { position: relative; display: block; margin-top: var(--space-3); border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border); max-height: 180px; }
.cover-preview { width: 100%; height: 180px; object-fit: cover; display: block; }
.preview-hover { position: absolute; inset: 0; background: rgba(0,0,0,0.5); color: white; display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.2s; font-size: 0.875rem; font-weight: 500; }
.preview-link:hover .preview-hover { opacity: 1; }
.toggle-row { display: flex; gap: var(--space-6); }
.toggle-label { display: flex; align-items: center; gap: var(--space-2); cursor: pointer; font-size: 0.875rem; color: var(--color-text-muted); }
.toggle-label input[type=checkbox] { accent-color: var(--color-accent); width: 16px; height: 16px; }
.form-actions { border-top: 1px solid var(--color-border); padding-top: var(--space-6); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-4); }
@media (max-width: 900px) { .form-grid { grid-template-columns: 1fr; } }
.content-builder { display: flex; flex-direction: column; gap: var(--space-4); margin-top: var(--space-2); }
.content-block { background: var(--color-bg); border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }
.block-header { display: flex; justify-content: space-between; align-items: center; padding: var(--space-2) var(--space-4); background: var(--color-surface-hover); border-bottom: 1px solid var(--color-border); }
.block-type { font-size: 0.75rem; font-weight: 700; color: var(--color-text-muted); letter-spacing: 0.05em; }
.block-actions { display: flex; gap: var(--space-2); }
.block-actions button { background: none; border: none; cursor: pointer; color: var(--color-text-muted); padding: 0 4px; font-size: 1rem; }
.block-actions button:hover:not(:disabled) { color: var(--color-text-strong); }
.block-actions button:disabled { opacity: 0.3; cursor: not-allowed; }
.btn-delete-block { color: #ef4444 !important; }
.block-body { padding: var(--space-4); }
.add-block-actions { display: flex; gap: var(--space-2); justify-content: center; padding: var(--space-4); border: 1px dashed var(--color-border); border-radius: var(--radius-md); flex-wrap: wrap; }
.block-preview-img { max-width: 100%; max-height: 300px; object-fit: contain; margin-top: var(--space-3); border-radius: var(--radius-sm); border: 1px solid var(--color-border); }
.uploading-text { font-size: 0.875rem; color: var(--color-accent); margin-top: var(--space-2); }
.quill-container { background: white; color: black; border-radius: var(--radius-sm); border: 1px solid var(--color-border); }
.quill-container .ql-container { min-height: 150px; }
.stat-item-edit { display: flex; gap: var(--space-2); align-items: center; margin-bottom: var(--space-2); }
.stat-item-edit button { background: none; border: none; font-size: 1.2rem; cursor: pointer; padding: 0 8px; }

/* Modal Styles */
.image-preview-modal { position: fixed; inset: 0; background: rgba(0,0,0,0.85); backdrop-filter: blur(4px); z-index: var(--z-modal); display: flex; align-items: center; justify-content: center; padding: var(--space-4); }
.modal-close-btn { position: absolute; top: var(--space-4); right: var(--space-4); background: var(--color-surface); border: 1px solid var(--color-border); color: var(--color-text); width: 36px; height: 36px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s ease; }
.modal-close-btn:hover { background: var(--color-surface-hover); color: var(--color-text-strong); }
.preview-modal-img { max-width: 100%; max-height: 90vh; object-fit: contain; border-radius: var(--radius-md); }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
