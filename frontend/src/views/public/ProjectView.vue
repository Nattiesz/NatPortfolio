<template>
  <div class="project-page-wrapper">
    <NavBar :profile="profile" />

    <div class="project-view">
      <div v-if="loading" class="loading">Loading project...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="project" class="project-content">
      <!-- Hero Header -->
      <header class="project-header">
        <h1 class="project-title">{{ project.title }}</h1>
        <p class="project-tagline" v-if="project.tagline">{{ project.tagline }}</p>
        
        <div class="project-meta-grid">
          <div class="meta-item" v-if="project.client || project.company">
            <span class="meta-label">Client</span>
            <span class="meta-value">{{ project.client || project.company }}</span>
          </div>
          <div class="meta-item" v-if="project.role">
            <span class="meta-label">Role</span>
            <span class="meta-value">{{ project.role }}</span>
          </div>
          <div class="meta-item" v-if="project.timeline_start">
            <span class="meta-label">Timeline</span>
            <span class="meta-value">{{ project.timeline_start }} <template v-if="project.timeline_end">— {{ project.timeline_end }}</template></span>
          </div>
        </div>
      </header>

      <!-- Cover Image -->
      <div class="cover-image-container" v-if="project.cover_image">
        <img :src="project.cover_image" :alt="project.title" />
      </div>

      <!-- Rich Text Body -->
      <div class="project-body" v-if="parsedDescription.length">
        <template v-for="(block, idx) in parsedDescription" :key="idx">
          <div v-if="block.type === 'text' && block.content" class="desc-block desc-text" v-html="formatText(block.content)"></div>
          <div v-else-if="block.type === 'image' && block.url" class="desc-block desc-image">
            <img :src="block.url" alt="Project content image" />
          </div>
          <div v-else-if="block.type === 'video' && block.url" class="desc-block desc-video">
            <iframe v-if="isEmbedUrl(block.url)" :src="embedUrl(block.url)" frameborder="0" allowfullscreen></iframe>
            <video v-else controls :src="block.url" class="native-video"></video>
          </div>
          <div v-else-if="block.type === 'stats' && block.items?.length" class="desc-block desc-stats">
            <div class="stat-item" v-for="(stat, sIdx) in block.items" :key="sIdx">
              <div class="stat-value">{{ stat.value }}</div>
              <div class="stat-label">{{ stat.label }}</div>
            </div>
          </div>
          <div v-else-if="block.type === 'legacy'" class="desc-block desc-text" v-html="block.content"></div>
        </template>
      </div>

      <!-- More Projects -->
      <div class="more-projects-section reveal-block" v-if="moreProjects.length">
        <h3 class="more-title">See More Projects</h3>
        <div class="projects-grid">
          <ProjectCard v-for="p in moreProjects" :key="p.id" :project="p" />
        </div>
      </div>

      <!-- Connect Section -->
      <div class="connect-section reveal-block">
        <h2 class="connect-title">Oh you're still here?</h2>
        <p class="connect-subtitle">Let's connect!</p>
        <div class="social-links">
          <a v-if="profile?.social_links?.behance" :href="profile.social_links.behance" target="_blank" class="social-btn" title="Behance">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-2.904h4.822c-.446-2.132-4.437-2.132-4.822 0zm-7.445-5.444l-.08 2.502c1.311-.318 2.212-.086 2.75 1.054.294.622.259 1.155-.262 1.62-.736.657-1.381.656-2.585.57l-.146 2.6c1.849.027 3.313-.423 4.148-1.792.518-.849.582-1.895.05-2.614-.386-.521-1.011-.823-1.688-.934 1.341-.301 2.247-1.464 2.115-2.883-.16-1.727-1.583-2.646-3.114-2.636-2.731.017-3.945-.461-4.826-1.527-1.077-1.303-1.259-2.919-.344-4.237 1.034-1.49 2.871-2.072 4.604-1.921 1.636.142 3.161.94 4.07 2.348.653 1.014.863 2.193.593 3.376h-3.086c.036-1.59-1.282-2.825-2.868-2.697-1.014.082-1.638.835-1.597 1.706.035.75.567 1.352 1.312 1.45.698.092 1.545.101 2.279-.057l.078-2.511-3.298-.415zm-2.164 12.348c-3.197 0-5.787-2.59-5.787-5.787s2.59-5.787 5.787-5.787 5.787 2.59 5.787 5.787-2.59 5.787-5.787 5.787z"/></svg>
          </a>
          <a v-if="profile?.social_links?.dribbble" :href="profile.social_links.dribbble" target="_blank" class="social-btn" title="Dribbble">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm8.56 6.376c1.171 1.512 1.895 3.42 1.933 5.485-1.472-.321-3.69-.512-5.83-.34-1.026-2.502-2.176-4.912-3.328-7.051 2.946-.669 5.567.147 7.225 1.906zm-7.669 1.157c1.118 2.052 2.234 4.357 3.235 6.745-3.351 1.054-6.903 1.258-9.356 1.286-.011-.197-.021-.397-.021-.597 0-3.181 1.328-6.046 3.456-8.083 1.011 1.296 2.001 2.941 2.686 4.417.832-1.127 1.637-2.4 2.37-3.768zm-5.632-4.144c2.148-1.28 4.708-1.89 7.189-1.547 1.053 1.947 2.062 4.148 2.981 6.357-3.344.423-6.495.275-8.887-.22-1.109-1.541-2.197-3.238-3.085-5.066 1.455-1.119 3.228-1.782 5.161-1.782.553 0 1.096.043 1.631.122l-4.99 2.136zm-5.084 6.13c.854 1.761 1.884 3.393 2.936 4.869-2.109 2.061-3.411 4.908-3.411 8.064 0 .341.018.679.052 1.012-.47-1.196-.732-2.504-.732-3.865 0-4.004 1.956-7.555 4.939-9.742l-3.784-.338zm10.742 12.016c-3.169 0-6.082-1.144-8.344-3.05 2.509-.125 6.16-.39 9.585-1.464 1.316 3.659 2.227 6.84 2.502 8.163-1.157.447-2.42.705-3.743.705zm5.733-3.666c-.347-1.392-1.309-4.733-2.651-8.529 1.961-.09 3.993.151 5.342.482-.32 3.21-1.674 6.126-3.862 8.351l1.171-.304z"/></svg>
          </a>
          <a v-if="profile?.social_links?.linkedin" :href="profile.social_links.linkedin" target="_blank" class="social-btn" title="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
          <a v-if="profile?.social_links?.github" :href="profile.social_links.github" target="_blank" class="social-btn" title="GitHub">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          </a>
          <a v-if="profile?.social_links?.instagram" :href="profile.social_links.instagram" target="_blank" class="social-btn" title="Instagram">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
          </a>
          <a v-if="profile?.email" :href="`mailto:${profile.email}`" class="social-btn" title="Email">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="24" height="24"><path d="M0 3v18h24v-18h-24zm6.623 7.929l-4.623 5.712v-9.458l4.623 3.746zm-4.141-5.929h19.035l-9.517 7.713-9.518-7.713zm5.694 7.188l3.824 3.099 3.83-3.104 5.612 6.817h-18.879l5.613-6.812zm9.208-1.264l4.616-3.741v9.348l-4.616-5.607z"/></svg>
          </a>
        </div>
      </div>
    </div>
    </div>
    
    <AppFooter :profile="profile" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/services/api'
import NavBar from '@/components/public/NavBar.vue'
import AppFooter from '@/components/public/AppFooter.vue'
import ProjectCard from '@/components/public/ProjectCard.vue'

const route = useRoute()
const project = ref(null)
const profile = ref(null)
const moreProjects = ref([])
const loading = ref(true)
const error = ref(null)
const observer = ref(null)

const parsedDescription = computed(() => {
  if (!project.value?.description) return []
  try {
    const parsed = JSON.parse(project.value.description)
    if (Array.isArray(parsed)) return parsed
    return [{ type: 'legacy', content: project.value.description }]
  } catch(e) {
    return [{ type: 'legacy', content: project.value.description }]
  }
})

function formatText(text) {
  if (!text) return ''
  if (text.includes('<p>') || text.includes('<ul>') || text.includes('<h1>') || text.includes('<h2>') || text.includes('<br>')) {
    return text;
  }
  return text.replace(/\n/g, '<br>')
}

function isEmbedUrl(url) {
  if (!url) return false
  return url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com')
}

function embedUrl(url) {
  if (!url) return ''
  let finalUrl = url
  const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`
  
  const vimeoMatch = url.match(/vimeo\.com\/(?:.*#|.*\/videos\/)?([0-9]+)/)
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`
  
  return finalUrl
}

function initObserver() {
  if (observer.value) observer.value.disconnect()
  observer.value = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('reveal-active'), 50)
        observer.value.unobserve(entry.target)
      }
    })
  }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' })
  
  document.querySelectorAll('.desc-block, .reveal-block').forEach((el, index) => {
    el.style.transitionDelay = `${(index % 5) * 100}ms`
    observer.value.observe(el)
  })
}

onMounted(async () => {
  try {
    const slug = route.params.slug
    
    // Fetch project and profile in parallel
    const [projRes, profRes, allProjRes] = await Promise.all([
      api.get(`/projects/${slug}`),
      api.get('/profile').catch(() => ({ data: null })),
      api.get('/projects').catch(() => ({ data: [] }))
    ])
    
    project.value = projRes.data
    if (profRes.data) profile.value = profRes.data
    if (allProjRes.data) {
      const projectsList = Array.isArray(allProjRes.data) ? allProjRes.data : (allProjRes.data.data || [])
      moreProjects.value = projectsList.filter(p => p.slug !== slug && p.is_published).slice(0, 2)
    }
    
    // Set SEO
    document.title = `${project.value.title} | Portfolio`
  } catch (err) {
    error.value = 'Failed to load project details.'
    console.error(err)
  } finally {
    loading.value = false
    await nextTick()
    initObserver()
  }
})
</script>

<style scoped>
.project-page-wrapper {
  background: var(--color-bg);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.project-view {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 8rem 2rem 4rem;
  width: 100%;
}

.project-header {
  margin-bottom: 4rem;
  text-align: center;
}

.project-title {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-family: var(--font-sans);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: var(--color-text-strong);
  margin-bottom: 1rem;
}

.project-tagline {
  font-size: 1.25rem;
  color: var(--color-text-muted);
  max-width: 800px;
  margin: 0 auto 3rem;
  line-height: 1.6;
}

.project-meta-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 3rem;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
  padding: 2rem 0;
}

.meta-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.meta-label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 700;
  color: var(--color-text-faint);
}

.meta-value {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
}

.cover-image-container {
  margin-bottom: 5rem;
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  background: var(--color-surface);
}

.cover-image-container img {
  width: 100%;
  height: auto;
  display: block;
}

.project-body {
  max-width: 1000px;
  margin: 0 auto 4rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-8);
}

.desc-block {
  width: 100%;
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.23, 1, 0.32, 1), transform 0.8s cubic-bezier(0.23, 1, 0.32, 1);
}
.desc-block.reveal-active {
  opacity: 1;
  transform: translateY(0);
}

.desc-text {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--color-text);
}

.desc-text :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: var(--radius-lg);
  margin: 2rem 0;
}

.desc-text :deep(h1), .desc-text :deep(h2), .desc-text :deep(h3) {
  color: var(--color-text-strong);
  margin-top: 3rem;
  margin-bottom: 1.5rem;
  font-family: var(--font-serif);
  font-style: italic;
}

.desc-text :deep(ul), .desc-text :deep(ol) {
  margin-left: var(--space-6);
  margin-bottom: var(--space-4);
}

.desc-image {
  margin: 1rem 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.05);
}

.desc-image img {
  width: 100%;
  height: auto;
  display: block;
}

.desc-video {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%;
}

.desc-video iframe, .desc-video .native-video {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: black;
}

.desc-stats {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);
  justify-content: center;
  margin: var(--space-8) 0;
}
.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  min-width: 150px;
}
.stat-value {
  font-size: 4rem;
  font-weight: 800;
  font-family: var(--font-sans);
  color: var(--color-accent);
  line-height: 1;
}
.stat-label {
  font-size: 1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-text-muted);
}

.reveal-block {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.23, 1, 0.32, 1), transform 0.8s cubic-bezier(0.23, 1, 0.32, 1);
}
.reveal-block.reveal-active {
  opacity: 1;
  transform: translateY(0);
}

.connect-section {
  text-align: center;
  margin: 6rem auto 2rem;
  padding: 4rem 0;
  max-width: 800px;
}
.connect-title {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-text-strong);
  margin-bottom: 0.5rem;
  font-style: italic;
}
.connect-subtitle {
  font-size: 1.25rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
}
.social-links {
  display: flex;
  justify-content: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}
.social-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: transparent;
  color: var(--color-text-strong);
  border: 1px solid var(--color-border);
  transition: all 0.3s ease;
}
.social-btn:hover {
  border-color: var(--color-text-strong);
  color: var(--color-bg);
  background: var(--color-text-strong);
  transform: translateY(-4px);
}

.more-projects-section {
  margin-top: 6rem;
  margin-bottom: 4rem;
  padding-top: 4rem;
}
.more-title {
  font-size: 2rem;
  font-family: var(--font-sans);
  font-weight: 800;
  margin-bottom: 2rem;
  color: var(--color-text-strong);
  text-align: center;
}
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 3rem;
}

.loading, .error {
  text-align: center;
  padding: 8rem 2rem;
  font-size: 1.25rem;
  color: var(--color-text-muted);
}
</style>
