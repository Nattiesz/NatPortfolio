<template>
  <RouterLink :to="`/project/${project.slug}`" class="project-card">
    <!-- Cover Image -->
    <div class="card-image">
      <img
        v-if="project.cover_image"
        :src="project.cover_image"
        :alt="project.title"
        loading="lazy"
      />
      <div v-else class="card-placeholder">
        <span>{{ project.title.charAt(0) }}</span>
      </div>
      <div class="card-overlay">
        <span class="card-view-label">View Project →</span>
      </div>
    </div>

    <!-- Info -->
    <div class="card-info">
      <div class="card-meta">
        <span class="tag" v-if="project.category" :style="{ borderColor: project.category.color + '40', color: project.category.color }">
          {{ project.category.name }}
        </span>
        <span class="card-timeline" v-if="project.timeline_start">
          {{ project.timeline_start }}
          <template v-if="project.timeline_end"> — {{ project.timeline_end }}</template>
        </span>
      </div>
      <h3 class="card-title">{{ project.title }}</h3>
      <p class="card-tagline" v-if="project.tagline">{{ project.tagline }}</p>
      <div class="card-tools" v-if="project.tools_used">
        <span class="tool" v-for="tool in toolsList" :key="tool">{{ tool }}</span>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ project: { type: Object, required: true } })

const toolsList = computed(() =>
  props.project.tools_used?.split(',').map(t => t.trim()).slice(0, 3) || []
)
</script>

<style scoped>
.project-card {
  cursor: pointer;
  background: transparent;
  transition: transform 0.4s var(--ease-out);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}
.project-card:hover {
  transform: translateY(-8px);
}
.project-card:hover .card-image img {
  transform: scale(1.05);
}
.project-card:hover .card-title {
  color: var(--color-accent);
}

.card-image {
  position: relative;
  aspect-ratio: 16/10;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-bg-secondary);
}
.card-image img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease-out);
}
.card-placeholder {
  width: 100%; height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-sans);
  font-size: 3rem;
  font-weight: 800;
  color: var(--color-text-faint);
}
.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.card-view-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: white;
  text-transform: uppercase;
  background: rgba(0,0,0,0.5);
  padding: var(--space-2) var(--space-4);
  border-radius: var(--radius-full);
  backdrop-filter: blur(8px);
}
.project-card:hover .card-overlay { opacity: 1; }

.card-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}
.card-meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: 0.6875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
}
.card-title {
  font-family: var(--font-sans);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--color-text-strong);
  line-height: 1.2;
  letter-spacing: -0.02em;
  transition: color 0.3s ease;
}
.card-tagline {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.6;
  max-width: 90%;
}
.card-tools {
  margin-top: var(--space-2);
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}
.tool {
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  text-transform: uppercase;
  background: var(--color-bg-secondary);
  padding: 2px 10px;
  border-radius: var(--radius-full);
}
</style>
