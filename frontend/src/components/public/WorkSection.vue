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

  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import ProjectCard from './ProjectCard.vue'
import api from '@/services/api'

const projects = ref([])
const categories = ref([])
const loading = ref(true)
const activeCategory = ref('all')


const filtered = computed(() => {
  if (activeCategory.value === 'all') return projects.value
  return projects.value.filter(p => p.category?.slug === activeCategory.value)
})

function setCategory(slug) { activeCategory.value = slug }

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
.work-section { background: var(--color-bg); padding: var(--space-32) 0; transition: var(--theme-transition); }

.section-header {
  margin-bottom: var(--space-16);
}
.section-label {
  display: block;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: var(--space-4);
}
.section-title { 
  color: var(--color-text-strong); 
  font-family: var(--font-sans);
  font-weight: 800;
  letter-spacing: -0.02em;
}

.filter-tabs {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
  margin-bottom: var(--space-16);
}
.filter-btn {
  padding: var(--space-2) var(--space-6);
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-text-muted);
  font-family: var(--font-sans);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s var(--ease-out);
}
.filter-btn:hover { border-color: var(--color-text-strong); color: var(--color-text-strong); }
.filter-btn.active {
  background: var(--color-text-strong);
  border-color: var(--color-text-strong);
  color: var(--color-bg);
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: var(--space-12);
}

@media (max-width: 768px) {
  .project-grid { grid-template-columns: 1fr; gap: var(--space-8); }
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
