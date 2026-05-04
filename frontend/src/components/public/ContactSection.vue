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

        <div class="connect-socials" v-if="socialLinks.length">
          <a
            v-for="link in socialLinks"
            :key="link.key"
            :href="link.url"
            target="_blank"
            rel="noopener"
            class="social-icon-btn"
            :title="link.label"
          >
            <svg v-if="link.key === 'github'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            <svg v-else-if="link.key === 'linkedin'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            <svg v-else-if="link.key === 'behance'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7h6.5C12.5 7 13 9.5 11 11.5c2 1 3.5 4.5 0 5.5H2.5V7z"></path><path d="M2.5 12h6"></path><path d="M14 7h7"></path><path d="M22 15.5c0 3-4 3-5 3s-5-1-5-3 1-5 5-5c4 0 5 2 5 3z"></path></svg>
            <svg v-else-if="link.key === 'dribbble'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path></svg>
            <svg v-else-if="link.key === 'instagram'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
          </a>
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

.connect-socials {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  justify-content: center;
}
.social-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid var(--color-border);
  color: var(--color-text);
  transition: all 0.3s ease;
  background: transparent;
}
.social-icon-btn svg {
  width: 20px;
  height: 20px;
}
.social-icon-btn:hover {
  border-color: var(--color-text-strong);
  color: var(--color-bg);
  background: var(--color-text-strong);
  transform: translateY(-3px);
}
</style>
