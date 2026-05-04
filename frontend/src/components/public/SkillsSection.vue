<template>
  <section id="skills" class="section skills-section" v-if="skills.length > 0">
    <div class="container">
      <div class="skills-header reveal">
        <span class="section-label">Expertise</span>
        <h2 class="section-title">Skills & Tools</h2>
      </div>

      <div class="category-filters reveal" v-if="categories.length > 1">
        <button 
          class="filter-btn" 
          :class="{ active: activeCategory === 'All' }" 
          @click="activeCategory = 'All'"
        >All</button>
        <button 
          v-for="cat in categories" 
          :key="cat" 
          class="filter-btn" 
          :class="{ active: activeCategory === cat }" 
          @click="activeCategory = cat"
        >{{ cat }}</button>
      </div>

      <TransitionGroup name="skill-list" tag="div" class="skills-grid">
        <div 
          v-for="(skill, index) in filteredSkills" 
          :key="skill.id" 
          class="skill-card" 
          :style="{ transitionDelay: `${(index % 8) * 0.1}s` }"
        >
          <div class="skill-info">
            <span class="skill-name">{{ skill.name }}</span>
            <span class="skill-pct">{{ getProficiencyLabel(skill.proficiency) }}</span>
          </div>
          <div class="skill-bar-wrap">
            <div class="skill-fill" :style="{ width: showBars ? `${skill.proficiency}%` : '0%' }"></div>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import api from '@/services/api'

const skills = ref([])
const activeCategory = ref('All')
const showBars = ref(false)

const categories = computed(() => {
  const cats = new Set()
  skills.value.forEach(s => {
    if (s.category && s.category.trim() !== '') cats.add(s.category.trim())
  })
  return Array.from(cats)
})

const filteredSkills = computed(() => {
  if (activeCategory.value === 'All') return skills.value
  return skills.value.filter(s => s.category?.trim() === activeCategory.value)
})

function getProficiencyLabel(pct) {
  if (pct >= 90) return 'Expert'
  if (pct >= 75) return 'Professional'
  if (pct >= 60) return 'Intermediate'
  if (pct >= 40) return 'Competent'
  return 'Beginner'
}

onMounted(async () => {
  try {
    const res = await api.get('/skills?public=true')
    // Sort by proficiency descending to show strongest skills first
    skills.value = res.data.sort((a, b) => b.proficiency - a.proficiency)
    
    // Trigger animation for the bars after a short delay
    setTimeout(() => {
      showBars.value = true
    }, 100)
  } catch {}
})
</script>

<style scoped>
.skills-section {
  background: var(--color-bg);
  padding: var(--space-24) 0;
  /* Using border for clean separation */
  border-bottom: 1px solid var(--color-border);
}

.skills-header {
  text-align: center;
  margin-bottom: var(--space-16);
}

.section-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-accent);
  margin-bottom: var(--space-4);
}

.section-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  color: var(--color-text-strong);
  line-height: 1.1;
  font-family: var(--font-serif);
  font-style: italic;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--space-10) var(--space-16);
  max-width: 1000px;
  margin: 0 auto;
}

.skill-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.skill-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.skill-name {
  font-weight: 600;
  font-size: 1.0625rem;
  color: var(--color-text-strong);
}

.skill-pct {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.skill-bar-wrap {
  width: 100%;
  height: 6px;
  background: var(--color-border); /* Visible background track */
  border-radius: 3px;
  overflow: hidden;
  position: relative;
}

.skill-fill {
  height: 100%;
  background: var(--color-accent); /* Vibrant visible bar */
  border-radius: 3px;
  width: 0;
  transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease;
}

.category-filters {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
  margin-bottom: var(--space-12);
}
.filter-btn {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
  padding: var(--space-2) var(--space-6);
  border-radius: var(--radius-full);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}
.filter-btn:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}
.filter-btn.active {
  background: var(--color-text-strong);
  color: var(--color-bg);
  border-color: var(--color-text-strong);
}

.skill-list-enter-active,
.skill-list-leave-active {
  transition: all 0.4s ease;
}
.skill-list-enter-from,
.skill-list-leave-to {
  opacity: 0;
  transform: translateY(15px);
}
.skill-list-leave-active {
  position: absolute;
}
</style>
