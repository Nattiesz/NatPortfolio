<template>
  <div>
    <NavBar :profile="profile" />
    <HeroSection :profile="profile" />
    <WorkSection />
    <AboutSection :profile="profile" />
    <SkillsSection />
    <ContactSection :profile="profile" />
    <AppFooter :profile="profile" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import NavBar from '@/components/public/NavBar.vue'
import HeroSection from '@/components/public/HeroSection.vue'
import WorkSection from '@/components/public/WorkSection.vue'
import AboutSection from '@/components/public/AboutSection.vue'
import SkillsSection from '@/components/public/SkillsSection.vue'
import ContactSection from '@/components/public/ContactSection.vue'
import AppFooter from '@/components/public/AppFooter.vue'
import api from '@/services/api'

const profile = ref(null)

onMounted(async () => {
  try {
    const res = await api.get('/profile')
    profile.value = res.data
    // SEO meta
    if (res.data.seo_title) document.title = res.data.seo_title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc && res.data.seo_description) metaDesc.content = res.data.seo_description
  } catch {}

  // Scroll reveal observer
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1 })

  document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el))
})
</script>
