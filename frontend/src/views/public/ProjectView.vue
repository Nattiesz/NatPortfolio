<template>
  <div class="project-view">
    <div v-if="loading" class="loading">Loading project...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="project" class="project-content">
      <h1>{{ project.title }}</h1>
      <div class="meta">
        <span class="category">{{ project.category?.name }}</span>
        <span class="date">{{ formatDate(project.date) }}</span>
      </div>
      <div class="image-container" v-if="project.imageUrl">
        <img :src="project.imageUrl" :alt="project.title" />
      </div>
      <div class="description" v-html="project.description"></div>
      <div class="links">
        <a v-if="project.liveUrl" :href="project.liveUrl" target="_blank" class="btn primary">Live Demo</a>
        <a v-if="project.githubUrl" :href="project.githubUrl" target="_blank" class="btn secondary">View Code</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
// Assuming a project service exists, if not this will need adjustment
// import projectService from '@/services/projectService'

const route = useRoute()
const project = ref(null)
const loading = ref(true)
const error = ref(null)

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long'
  })
}

onMounted(async () => {
  try {
    const slug = route.params.slug
    // For now, placeholder logic
    // const response = await projectService.getProjectBySlug(slug)
    // project.value = response.data
    
    // Placeholder data to avoid empty screen
    project.value = {
      title: 'Project Title',
      description: '<p>Project description will appear here.</p>',
      category: { name: 'Web Development' },
      date: new Date()
    }
  } catch (err) {
    error.value = 'Failed to load project details.'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.project-view {
  max-width: 1000px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.loading, .error {
  text-align: center;
  padding: 4rem;
}

h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.meta {
  display: flex;
  gap: 1rem;
  color: var(--text-muted);
  margin-bottom: 2rem;
}

.image-container {
  margin-bottom: 2rem;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

.image-container img {
  width: 100%;
  height: auto;
  display: block;
}

.description {
  line-height: 1.8;
  font-size: 1.1rem;
  margin-bottom: 3rem;
}

.links {
  display: flex;
  gap: 1rem;
}

.btn {
  padding: 0.8rem 2rem;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn.primary {
  background: var(--primary-color);
  color: white;
}

.btn.secondary {
  background: var(--bg-secondary);
  color: var(--text-primary);
}
</style>
