<template>
  <section id="about" class="section about-section">
    <div class="container">
      <div class="about-grid">
        <!-- Left: Text -->
        <div class="about-text reveal-left">
          <span class="section-label">About Me</span>
          <h2 class="about-title">{{ profile?.name || 'Hello, I\'m a Designer' }}</h2>
          <div class="about-bio">
            <p>{{ profile?.bio || 'I am a creative designer who loves crafting beautiful and meaningful digital experiences.' }}</p>
          </div>

          <!-- Resume -->
          <div class="about-actions" v-if="profile?.resume_url" style="margin-top: 2rem;">
            <a :href="profile.resume_url" target="_blank" class="btn btn-ghost">
              Download Resume
            </a>
          </div>
        </div>

        <!-- Right: Avatar / Image placeholder -->
        <div class="about-visual reveal" style="transition-delay:0.15s">
          <div class="avatar-frame">
            <img v-if="profile?.avatar_url" :src="profile.avatar_url" :alt="profile.name" />
            <div v-else class="avatar-placeholder">
              <span>{{ profile?.name?.charAt(0) || 'N' }}</span>
            </div>
            <div class="avatar-ring" />
            <div class="avatar-dot" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({ profile: Object })
</script>

<style scoped>
.about-section {
  background: var(--color-bg-secondary);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-16);
  align-items: center;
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
.about-title {
  font-size: clamp(2rem, 4vw, 3rem);
  color: var(--color-text-strong);
  margin-bottom: var(--space-6);
  font-style: italic;
}
.about-bio p {
  font-size: 1.0625rem;
  line-height: 1.9;
  color: var(--color-text-muted);
  margin-bottom: var(--space-8);
}

/* Avatar */
.about-visual { display: flex; justify-content: center; }
.avatar-frame {
  position: relative;
  width: 360px; height: 360px;
  max-width: 100%;
}
.avatar-frame img {
  width: 100%; height: 100%;
  object-fit: cover;
  border-radius: 40% 60% 60% 40% / 50% 40% 60% 50%;
  border: 1px solid var(--color-border);
}
.avatar-placeholder {
  width: 100%; height: 100%;
  border-radius: 40% 60% 60% 40% / 50% 40% 60% 50%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 6rem;
  color: var(--color-text-faint);
  font-style: italic;
}
.avatar-ring {
  position: absolute;
  inset: -16px;
  border-radius: 40% 60% 60% 40% / 50% 40% 60% 50%;
  border: 1px dashed var(--color-border);
  animation: spin 30s linear infinite;
}
.avatar-dot {
  position: absolute;
  top: 8%; right: 8%;
  width: 16px; height: 16px;
  border-radius: 50%;
  background: var(--color-accent);
  box-shadow: var(--shadow-glow);
  animation: float 3s ease-in-out infinite;
}

@media (max-width: 900px) {
  .about-grid { grid-template-columns: 1fr; }
  .about-visual { order: -1; }
  .avatar-frame { width: 260px; height: 260px; }
}
</style>
