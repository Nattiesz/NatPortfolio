<template>
  <article class="project-card" @click="$emit('open', project)">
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
        <span class="tag" v-if="project.Category" :style="{ borderColor: project.Category.color + '40', color: project.Category.color }">
          {{ project.Category.name }}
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
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ project: { type: Object, required: true } })
defineEmits(['open'])

const toolsList = computed(() =>
  props.project.tools_used?.split(',').map(t => t.trim()).slice(0, 3) || []
)
</script>

<style scoped>
.project-card {
  cursor: pointer;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  transition: border-color 0.3s ease, transform 0.3s var(--ease-spring), box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
}
.project-card:hover {
  border-color: var(--color-border-hover);
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
}
.project-card:hover .card-overlay { opacity: 1; }
.project-card:hover .card-image img { transform: scale(1.05); }

.card-image {
  position: relative;
  aspect-ratio: 4/3;
  overflow: hidden;
  background: var(--color-surface-hover);
}
.card-image img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-out);
}
.card-placeholder {
  width: 100%; height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 4rem;
  color: var(--color-text-faint);
  font-style: italic;
}
.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.card-view-label {
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: white;
  text-transform: uppercase;
}

.card-info {
  padding: var(--space-5) var(--space-5) var(--space-5);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  flex: 1;
}
.card-meta {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}
.card-timeline {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}
.card-title {
  font-family: var(--font-serif);
  font-size: 1.25rem;
  color: var(--color-text-strong);
  font-style: italic;
  line-height: 1.3;
}
.card-tagline {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card-tools {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}
.tool {
  font-size: 0.6875rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 2px 8px;
}
</style>
