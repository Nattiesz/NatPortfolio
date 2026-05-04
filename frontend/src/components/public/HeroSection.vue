<template>
  <section class="hero" ref="heroRef">
    <div class="hero-container">
      <!-- 1. Brand Logo (Restored theme-aware logos) -->
      <div class="hero-logo-box">
        <img :src="currentLogo" alt="Pornpan Logo" class="hero-main-logo" />
      </div>

      <!-- 2. Role Text -->
      <div class="hero-text-box">
        <div class="hero-roles" v-if="profile?.hero_headline">
          <template v-for="(line, index) in profile.hero_headline.split('\n').filter(Boolean)" :key="index">
            <span class="role">{{ line.trim() }}</span>
            <span class="sep" v-if="index < profile.hero_headline.split('\n').filter(Boolean).length - 1">•</span>
          </template>
        </div>
        <div class="hero-roles" v-else>
          <span class="role">Developer</span>
          <span class="sep">•</span>
          <span class="role">Programmer</span>
          <span class="sep">•</span>
          <span class="role">UX/UI Designer</span>
        </div>
        
        <div class="hero-subtext" v-if="profile?.hero_subtext">
          <p>{{ profile.hero_subtext }}</p>
        </div>

        <div class="hero-actions">
          <a href="#work" class="cta-link" @click.prevent="scrollTo('work')">View Projects</a>
          <span class="cta-sep">/</span>
          <a href="#contact" class="cta-link secondary" @click.prevent="scrollTo('contact')">Contact Me</a>
        </div>
      </div>

      <!-- 3. Lottie Animation (Gentle Zoom/Crop) -->
      <div class="hero-lottie-wrapper">
        <div class="lottie-crop-box">
          <div ref="lottieContainer" class="lottie-container"></div>
          
          <!-- Specific Hit Area over the Cat -->
          <div class="mascot-hit-area" @click="triggerMeow">
            <Transition name="bubble">
              <div v-if="showMeow" class="meow-bubble mascot-bubble">Meow! 🐾</div>
            </Transition>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Hint -->
    <div class="scroll-hint anim-fade">
      <div class="hint-text">Scroll Down</div>
      <div class="hint-bar">
        <div class="hint-progress" />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import gsap from 'gsap'
import lottie from 'lottie-web'
import { useTheme } from '@/composables/useTheme'
import lottieData from '@/assets/workingwomenonlaptop.json'

const props = defineProps({ profile: Object })
const { theme } = useTheme()

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const heroRef = ref(null)
const lottieContainer = ref(null)
const isMobile = ref(false)
const showMeow = ref(false)

// Restore theme-aware logos
const currentLogo = computed(() => theme.value === 'dark' ? '/logo_dark.png' : '/logo_light.png')

function triggerMeow() {
  if (showMeow.value) return
  showMeow.value = true
  setTimeout(() => {
    showMeow.value = false
  }, 2500)
}

function checkMobile() {
  isMobile.value = window.innerWidth < 768
}

let lottieAnim = null

function initLottie() {
  if (lottieAnim) lottieAnim.destroy()
  
  if (lottieContainer.value) {
    lottieAnim = lottie.loadAnimation({
      container: lottieContainer.value,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: lottieData,
      rendererSettings: {
        preserveAspectRatio: 'xMidYMid meet', // Changed back from slice to avoid over-cropping
        clearCanvas: true
      }
    })

    lottieAnim.addEventListener('DOMLoaded', () => {
      lottieAnim.play()
    })
  }
}

function initAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 1.2 } })
  
  tl.from('.hero-main-logo', {
    y: 60,
    opacity: 0,
    scale: 0.8,
    delay: 0.5
  })
  .from('.hero-roles', {
    y: 20,
    opacity: 0,
    duration: 1
  }, '-=0.8')
  .from('.hero-actions', {
    y: 15,
    opacity: 0,
  }, '-=0.6')
  .from('.hero-lottie-wrapper', {
    scale: 0.9,
    opacity: 0,
    duration: 1.5
  }, '-=1')
}

function onResize() {
  checkMobile()
}

onMounted(() => {
  checkMobile()
  initLottie()
  initAnimations()
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  if (lottieAnim) lottieAnim.destroy()
  window.removeEventListener('resize', onResize)
})
</script>

<style scoped>
.hero {
  position: relative;
  height: 100vh;
  min-height: 1200px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--color-bg);
  transition: background 0.5s ease;
  text-align: center;
}

.hero-container {
  position: relative;
  z-index: 10;
  padding: var(--space-20) var(--space-8) var(--space-20);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-1);
}

/* ── Logo ────────────────────────────────────────────────────────────────── */
.hero-logo-box {
  width: 550px; 
  margin-bottom: var(--space-1);
  position: relative;
}

.hero-main-logo {
  width: 100%;
  height: auto;
  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.06));
}

/* ── Typography ──────────────────────────────────────────────────────────── */
.hero-roles {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-6);
  font-size: 1.35rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: var(--color-accent);
  margin-bottom: var(--space-4);
}
.sep { opacity: 0.4; color: var(--color-text-muted); }

.hero-subtext {
  font-size: 1.15rem;
  color: var(--color-text-muted);
  margin: 0 auto var(--space-6) auto;
  text-align: center;
  max-width: 600px;
  line-height: 1.6;
}

/* ── Actions ─────────────────────────────────────────────────────────────── */
.hero-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
  margin-bottom: var(--space-4);
}
.cta-link {
  font-size: 1.25rem;
  font-weight: 800;
  text-decoration: none;
  color: var(--color-text-strong);
  position: relative;
  padding: var(--space-2) 0;
  transition: color 0.3s ease;
}
.cta-link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; width: 0; height: 3px;
  background: var(--color-accent);
  transition: width 0.4s cubic-bezier(0.76, 0, 0.24, 1);
}
.cta-link:hover { color: var(--color-accent); }
.cta-link:hover::after { width: 100%; }

.cta-sep {
  color: var(--color-border);
  font-weight: 300;
  font-size: 1.5rem;
}

/* ── Lottie (GENTLE ZOOM/CROP) ─────────────────────────────────────────── */
.hero-lottie-wrapper {
  margin-top: -30px;
  z-index: 11;
  padding-bottom: 100px;
  position: relative;
}

.mascot-hit-area {
  position: absolute;
  top: 50%;
  left: 35%;
  width: 150px;
  height: 150px;
  transform: translate(-50%, -50%);
  cursor: pointer;
  z-index: 25;
  /* border: 1px solid red; */ /* For debugging */
}

.mascot-bubble {
  position: absolute;
  top: -85px;
  left: 50%;
  transform: translateX(-50%);
  background: #f4da9e;
  color: #000;
  padding: var(--space-1) var(--space-4);
  border-radius: var(--radius-full);
  font-weight: 800;
  font-size: 0.95rem;
  box-shadow: var(--shadow-lg), 0 0 20px var(--color-accent-soft);
  z-index: 30;
  white-space: nowrap;
}
.mascot-bubble::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%);
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 6px solid #f4da9e;
}

/* Transitions */
.bubble-enter-active {
  animation: bubble-in 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.bubble-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.bubble-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-5px) scale(0.9);
}

@keyframes bubble-in {
  0% { opacity: 0; transform: translateX(-50%) scale(0) translateY(10px); }
  100% { opacity: 1; transform: translateX(-50%) scale(1) translateY(0); }
}

.lottie-crop-box {
  width: 700px; /* Wider to show more */
  height: 550px; /* Taller to avoid over-cropping */
  overflow: hidden;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-2xl);
}
.lottie-container {
  width: 750px; /* Gentle zoom (from 800px) */
  height: 750px;
  transform: translateY(10px); 
  filter: drop-shadow(0 20px 40px rgba(0,0,0,0.08));
}

/* ── Scroll Hint ─────────────────────────────────────────────────────────── */
.scroll-hint {
  position: absolute;
  bottom: var(--space-12);
  left: 50%;
  transform: translateX(-50%);
  z-index: 15;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-4);
}
.hint-text {
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-weight: 800;
  color: var(--color-text-muted);
}
.hint-bar {
  width: 1px;
  height: 60px;
  background: var(--color-border);
  overflow: hidden;
  position: relative;
}
.hint-progress {
  position: absolute;
  top: 0; left: 0; width: 100%; height: 40%;
  background: var(--color-accent);
  animation: scrollFlow 2.5s cubic-bezier(0.76, 0, 0.24, 1) infinite;
}

@keyframes scrollFlow {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(300%); }
}

@media (max-width: 768px) {
  .hero { min-height: 1000px; }
  .hero-logo-box { width: 320px; }
  .hero-roles { font-size: 1.1rem; flex-direction: column; gap: var(--space-2); letter-spacing: 0.15em; }
  .hero-roles .sep { display: none; }
  .lottie-crop-box { width: 450px; height: 350px; }
  .lottie-container { width: 500px; height: 500px; }
  /* .scroll-hint is now visible on mobile */
  .scroll-hint { bottom: var(--space-6); scale: 0.8; }
}
</style>
