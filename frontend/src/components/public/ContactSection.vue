<template>
  <section id="contact" class="section contact-section">
    <div class="container">
      <div class="contact-inner reveal">
        <span class="section-label">Get In Touch</span>
        <h2 class="contact-title">Let's work<br /><em>together.</em></h2>
        <p class="contact-sub">Have a project in mind? I'd love to hear about it.</p>

        <a :href="`mailto:${profile?.email || 'hello@example.com'}`" class="contact-email">
          {{ profile?.email || 'hello@example.com' }}
          <span class="email-arrow">→</span>
        </a>

        <div class="contact-social" v-if="socialLinks.length">
          <a
            v-for="link in socialLinks"
            :key="link.key"
            :href="link.url"
            target="_blank"
            rel="noopener"
            class="contact-social-btn"
          >{{ link.label }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ profile: Object })
const socialLinks = computed(() => {
  if (!props.profile?.social_links) return []
  const map = { instagram: 'Instagram', behance: 'Behance', dribbble: 'Dribbble', linkedin: 'LinkedIn', github: 'GitHub' }
  return Object.entries(props.profile.social_links).filter(([, url]) => url).map(([key, url]) => ({ key, url, label: map[key] || key }))
})
</script>

<style scoped>
.contact-section {
  background: var(--color-bg);
  text-align: center;
  padding: var(--space-32) 0;
}
.section-label {
  display: block;
  font-size: 0.75rem; font-weight: 700;
  letter-spacing: 0.15em; text-transform: uppercase;
  color: var(--color-accent); margin-bottom: var(--space-5);
}
.contact-title {
  font-size: clamp(3rem, 7vw, 6rem);
  color: var(--color-text-strong);
  margin-bottom: var(--space-5);
  line-height: 1.1;
}
.contact-title em { color: var(--color-accent); }
.contact-sub { font-size: 1.0625rem; color: var(--color-text-muted); margin-bottom: var(--space-10); }
.contact-email {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-serif);
  font-size: clamp(1.2rem, 3vw, 2rem);
  font-style: italic;
  color: var(--color-text-strong);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: var(--space-2);
  margin-bottom: var(--space-10);
  transition: color 0.2s ease, border-color 0.2s ease;
}
.contact-email:hover { color: var(--color-accent); border-color: var(--color-accent); }
.email-arrow { transition: transform 0.2s ease; }
.contact-email:hover .email-arrow { transform: translateX(8px); }

.contact-social {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
.contact-social-btn {
  padding: var(--space-2) var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: 0.8125rem; font-weight: 500;
  color: var(--color-text-muted);
  transition: all 0.2s ease;
}
.contact-social-btn:hover { border-color: var(--color-text-strong); color: var(--color-text-strong); transform: translateY(-2px); }
</style>
