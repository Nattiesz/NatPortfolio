<template>
  <section id="work" class="section work-section">
    <div class="container">
      <!-- Header -->
      <div class="section-header reveal">
        <span class="section-label">Selected Work</span>
        <h2 class="section-title">Projects</h2>
      </div>

      <!-- Category Filter -->
      <div class="filter-tabs reveal" style="transition-delay:0.1s">
        <button
          class="filter-btn"
          :class="{ active: activeCategory === 'all' }"
          @click="setCategory('all')"
        >All</button>
        <button
          v-for="cat in categories"
          :key="cat.id"
          class="filter-btn"
          :class="{ active: activeCategory === cat.slug }"
          @click="setCategory(cat.slug)"
        >{{ cat.name }}</button>
      </div>

      <!-- Project Grid -->
      <TransitionGroup name="grid" tag="div" class="project-grid">
        <ProjectCard
          v-for="project in filtered"
          :key="project.id"
          :project="project"
          @open="openProject"
        />
      </TransitionGroup>

      <!-- Empty state -->
      <div v-if="!loading && filtered.length === 0" class="empty-state">
        <p>No projects in this category yet.</p>
      </div>

      <!-- Loading skeleton -->
      <div v-if="loading" class="project-grid">
        <div v-for="i in 6" :key="i" class="skeleton card-skeleton" />
      </div>
    </div>

    <!-- Project Modal -->
    <ProjectModal :project="selectedProject" @close="selectedProject = null" />
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ProjectCard from './ProjectCard.vue'
import ProjectModal from './ProjectModal.vue'
import api from '@/services/api'

const projects = ref([])
const categories = ref([])
const loading = ref(true)
const activeCategory = ref('all')
const selectedProject = ref(null)

const filtered = computed(() => {
  if (activeCategory.value === 'all') return projects.value
  return projects.value.filter(p => p.Category?.slug === activeCategory.value)
})

function setCategory(slug) { activeCategory.value = slug }
function openProject(project) { selectedProject.value = project }

onMounted(async () => {
  try {
    const [projRes, catRes] = await Promise.all([
      api.get('/projects'),
      api.get('/categories')
    ])
    projects.value = projRes.data.data || []
    categories.value = catRes.data || []
  } finally {
    loading.value = false
    // Trigger scroll reveal
    setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => {
        new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) el.classList.add('is-visible')
        }, { threshold: 0.1 }).observe(el)
      })
    }, 100)
  }
})
</script>

<style scoped>
.work-section { background: var(--color-bg); }

.section-header {
  margin-bottom: var(--space-10);
}
.section-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: var(--space-3);
}
.section-title { color: var(--color-text-strong); }

.filter-tabs {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
  margin-bottom: var(--space-12);
}
.filter-btn {
  padding: var(--space-2) var(--space-5);
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text-muted);
  font-family: var(--font-sans);
  font-size: 0.8125rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
}
.filter-btn:hover { border-color: var(--color-border-hover); color: var(--color-text); }
.filter-btn.active {
  background: var(--color-text-strong);
  border-color: var(--color-text-strong);
  color: var(--color-bg);
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--space-6);
}

.card-skeleton { height: 420px; }

.empty-state {
  text-align: center;
  padding: var(--space-16);
  color: var(--color-text-muted);
}

/* Grid transition */
.grid-enter-active, .grid-leave-active { transition: all 0.35s var(--ease-out); }
.grid-enter-from { opacity: 0; transform: scale(0.95); }
.grid-leave-to   { opacity: 0; transform: scale(0.95); }
</style>
