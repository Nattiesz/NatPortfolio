<template>
  <!-- Project Modal Overlay -->
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="project" class="modal-backdrop" @click.self="$emit('close')">
        <div class="modal-panel">
          <!-- Close -->
          <button class="modal-close" @click="$emit('close')" aria-label="Close">✕</button>

          <!-- Image Gallery -->
          <div class="modal-gallery" v-if="images.length">
            <img :src="images[activeImage].url" :alt="images[activeImage].alt_text || project.title" class="modal-main-img" />
            <div class="modal-thumbs" v-if="images.length > 1">
              <button
                v-for="(img, i) in images"
                :key="i"
                class="thumb"
                :class="{ active: i === activeImage }"
                @click="activeImage = i"
              >
                <img :src="img.url" :alt="`Thumbnail ${i+1}`" />
              </button>
            </div>
          </div>
          <div class="modal-cover-placeholder" v-else-if="project.cover_image">
            <img :src="project.cover_image" :alt="project.title" />
          </div>

          <!-- Info -->
          <div class="modal-body">
            <div class="modal-header">
              <span class="tag" v-if="project.Category" :style="{ color: project.Category?.color }">
                {{ project.Category?.name }}
              </span>
              <h2 class="modal-title">{{ project.title }}</h2>
              <p class="modal-tagline" v-if="project.tagline">{{ project.tagline }}</p>
            </div>

            <!-- Metadata grid (arissar.com style) -->
            <dl class="modal-meta-grid">
              <div class="meta-item" v-if="project.project_type">
                <dt>Project Type</dt><dd>{{ project.project_type }}</dd>
              </div>
              <div class="meta-item" v-if="project.client || project.company">
                <dt>{{ project.client ? 'Client' : 'Company' }}</dt>
                <dd>{{ project.client || project.company }}</dd>
              </div>
              <div class="meta-item" v-if="project.role">
                <dt>Role</dt><dd>{{ project.role }}</dd>
              </div>
              <div class="meta-item" v-if="project.strategies">
                <dt>Strategies</dt><dd>{{ project.strategies }}</dd>
              </div>
              <div class="meta-item" v-if="project.tools_used">
                <dt>Tools Used</dt><dd>{{ project.tools_used }}</dd>
              </div>
              <div class="meta-item" v-if="project.timeline_start">
                <dt>Timeline</dt>
                <dd>{{ project.timeline_start }}<template v-if="project.timeline_end"> — {{ project.timeline_end }}</template></dd>
              </div>
            </dl>

            <div class="modal-description" v-if="project.description">
              <p>{{ project.description }}</p>
            </div>

            <a v-if="project.external_url" :href="project.external_url" target="_blank" rel="noopener" class="btn btn-primary modal-cta">
              View Live Project ↗
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  project: { type: Object, default: null }
})
defineEmits(['close'])

const activeImage = ref(0)

const images = computed(() => props.project?.images || [])

watch(() => props.project, () => { activeImage.value = 0 })
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.85);
  backdrop-filter: blur(8px);
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  overflow-y: auto;
}
.modal-panel {
  position: relative;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}
.modal-close {
  position: absolute;
  top: var(--space-4); right: var(--space-4);
  z-index: 10;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  color: var(--color-text);
  cursor: pointer;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}
.modal-close:hover { background: var(--color-surface-hover); color: var(--color-text-strong); }

.modal-gallery, .modal-cover-placeholder {
  width: 100%;
  aspect-ratio: 16/9;
  overflow: hidden;
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  background: var(--color-surface);
}
.modal-main-img { width: 100%; height: 100%; object-fit: cover; }
.modal-cover-placeholder img { width: 100%; height: 100%; object-fit: cover; }

.modal-thumbs {
  display: flex;
  gap: var(--space-2);
  padding: var(--space-3);
  overflow-x: auto;
  background: var(--color-surface);
}
.thumb {
  width: 64px; height: 48px;
  flex-shrink: 0;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 2px solid transparent;
  cursor: pointer;
  background: none;
  transition: border-color 0.2s ease;
}
.thumb.active { border-color: var(--color-accent); }
.thumb img { width: 100%; height: 100%; object-fit: cover; }

.modal-body {
  padding: var(--space-8);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}
.modal-header { display: flex; flex-direction: column; gap: var(--space-3); }
.modal-title {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  color: var(--color-text-strong);
  font-style: italic;
}
.modal-tagline { font-size: 1.0625rem; color: var(--color-text-muted); }

.modal-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--space-4);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  padding: var(--space-5) 0;
}
.meta-item { display: flex; flex-direction: column; gap: 4px; }
.meta-item dt {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-muted);
}
.meta-item dd {
  font-size: 0.9375rem;
  color: var(--color-text);
}
.modal-description p {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.8;
}
.modal-cta { align-self: flex-start; }

/* Transitions */
.modal-enter-active, .modal-leave-active { transition: opacity 0.3s ease; }
.modal-enter-active .modal-panel, .modal-leave-active .modal-panel {
  transition: transform 0.3s var(--ease-spring);
}
.modal-enter-from { opacity: 0; }
.modal-enter-from .modal-panel { transform: scale(0.95) translateY(20px); }
.modal-leave-to { opacity: 0; }
.modal-leave-to .modal-panel { transform: scale(0.95) translateY(20px); }
</style>
