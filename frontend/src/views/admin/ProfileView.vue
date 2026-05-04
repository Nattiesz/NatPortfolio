<template>
  <AdminLayout>
    <div class="profile-page">
      <div class="page-header">
        <h2 class="page-title">Profile Settings</h2>
        <button class="btn btn-primary" @click="handleSave" :disabled="saving">
          {{ saving ? 'Saving...' : 'Save Changes' }}
        </button>
      </div>

      <p v-if="success" class="alert-success">✓ {{ success }}</p>
      <p v-if="error" class="alert-error">✕ {{ error }}</p>

      <div class="profile-grid">
        <!-- Basic Info -->
        <div class="form-card">
          <h3 class="card-title">Basic Information</h3>
          <div class="form-group">
            <label class="form-label">Full Name *</label>
            <input v-model="form.name" class="form-input" placeholder="Your Name" />
          </div>
          <div class="form-group">
            <label class="form-label">Title / Role</label>
            <input v-model="form.title" class="form-input" placeholder="e.g. Creative Designer & Developer" />
          </div>
          <div class="form-group">
            <label class="form-label">Email</label>
            <input v-model="form.email" type="email" class="form-input" placeholder="hello@yoursite.com" />
          </div>
          <div class="form-group">
            <label class="form-label">Bio</label>
            <textarea v-model="form.bio" class="form-textarea" placeholder="Tell your story..." style="min-height:150px" />
          </div>
          <div class="form-group">
            <label class="form-label">Avatar</label>
            <div style="display:flex;gap:8px;">
              <input v-model="form.avatar_url" class="form-input" placeholder="https://... or /uploads/..." style="flex:1" />
              <button type="button" class="btn btn-ghost" @click="$refs.avatarInput.click()">Upload</button>
              <input type="file" ref="avatarInput" @change="(e) => handleFileUpload(e, 'avatar_url')" accept="image/*" style="display:none" />
            </div>
            <img v-if="form.avatar_url" :src="form.avatar_url" class="avatar-preview" alt="Avatar" />
          </div>
          <div class="form-group">
            <label class="form-label">Resume / CV</label>
            <div style="display:flex;gap:8px;">
              <input v-model="form.resume_url" class="form-input" placeholder="https://..." style="flex:1" />
              <button type="button" class="btn btn-ghost" @click="$refs.resumeInput.click()">Upload</button>
              <input type="file" ref="resumeInput" @change="(e) => handleFileUpload(e, 'resume_url')" accept=".pdf,.doc,.docx" style="display:none" />
            </div>
          </div>
        </div>

        <!-- Hero Section -->
        <div class="form-card">
          <h3 class="card-title">Hero Section</h3>
          <div class="form-group">
            <label class="form-label">Hero Headline</label>
            <textarea v-model="form.hero_headline" class="form-textarea" placeholder="Designing&#10;Experiences" style="min-height:100px" />
            <span class="form-hint">Use newline to split into multiple lines</span>
          </div>
          <div class="form-group">
            <label class="form-label">Hero Subtext</label>
            <input v-model="form.hero_subtext" class="form-input" placeholder="Based in Bangkok, Thailand." />
          </div>

          <h3 class="card-title" style="margin-top:var(--space-8)">Social Links</h3>
          <div v-for="key in socialKeys" :key="key" class="form-group">
            <label class="form-label" style="text-transform:capitalize">{{ key }}</label>
            <input v-model="form.social_links[key]" type="url" class="form-input" :placeholder="`https://${key}.com/yourhandle`" />
          </div>

          <h3 class="card-title" style="margin-top:var(--space-8)">SEO</h3>
          <div class="form-group">
            <label class="form-label">SEO Title</label>
            <input v-model="form.seo_title" class="form-input" placeholder="Portfolio — Your Name" />
          </div>
          <div class="form-group">
            <label class="form-label">SEO Description</label>
            <textarea v-model="form.seo_description" class="form-textarea" placeholder="Short description for search engines..." />
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import api from '@/services/api'

const saving = ref(false)
const success = ref('')
const error = ref('')
const socialKeys = ['instagram', 'behance', 'dribbble', 'linkedin', 'github']

const form = ref({
  name: '', title: '', email: '', bio: '', avatar_url: '', resume_url: '',
  hero_headline: '', hero_subtext: '', seo_title: '', seo_description: '',
  social_links: { instagram: '', behance: '', dribbble: '', linkedin: '', github: '' }
})

onMounted(async () => {
  try {
    const res = await api.get('/profile')
    const data = res.data
    // Merge social_links safely
    form.value = {
      ...form.value,
      ...data,
      social_links: { ...form.value.social_links, ...(data.social_links || {}) }
    }
  } catch {}
})

async function handleFileUpload(event, field) {
  const file = event.target.files[0]
  if (!file) return

  const formData = new FormData()
  formData.append('file', file)

  saving.value = true
  success.value = ''
  error.value = ''

  try {
    const res = await api.post('/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    form.value[field] = res.data.url
    success.value = 'File uploaded successfully!'
    setTimeout(() => { success.value = '' }, 3000)
  } catch (err) {
    error.value = 'Failed to upload file'
  } finally {
    saving.value = false
    event.target.value = ''
  }
}

async function handleSave() {
  saving.value = true; success.value = ''; error.value = ''
  try {
    await api.put('/profile', form.value)
    success.value = 'Profile saved successfully!'
    setTimeout(() => { success.value = '' }, 3000)
  } catch (err) {
    error.value = err.response?.data?.error || 'Save failed'
  } finally { saving.value = false }
}
</script>

<style scoped>
.profile-page { display: flex; flex-direction: column; gap: var(--space-6); }
.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title { font-family: var(--font-serif); font-size: 1.75rem; color: var(--color-text-strong); font-style: italic; }
.profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6); }
.form-card { background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-6); display: flex; flex-direction: column; }
.card-title { font-size: 1rem; font-weight: 600; color: var(--color-text-strong); margin-bottom: var(--space-5); }
.avatar-preview { margin-top: var(--space-3); width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid var(--color-border); }
.form-hint { font-size: 0.75rem; color: var(--color-text-muted); margin-top: var(--space-1); }
.alert-success { font-size: 0.875rem; color: #10b981; background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.2); border-radius: var(--radius-md); padding: var(--space-3) var(--space-4); }
.alert-error { font-size: 0.875rem; color: #ef4444; background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.2); border-radius: var(--radius-md); padding: var(--space-3) var(--space-4); }
@media (max-width: 900px) { .profile-grid { grid-template-columns: 1fr; } }
</style>
