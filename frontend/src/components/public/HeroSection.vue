<template>
  <section class="hero" ref="heroRef">
    <!-- Three.js Canvas Background -->
    <canvas ref="canvasRef" class="hero-canvas" />

    <!-- Content -->
    <div class="hero-content">
      <div class="hero-label anim-fade-in">
        <span class="dot" /><span>{{ profile?.title || 'Creative Designer' }}</span>
      </div>

      <h1 class="hero-headline anim-fade-up" style="animation-delay:0.1s">
        <span v-for="(line, i) in headlineLines" :key="i">
          {{ line }}<br v-if="i < headlineLines.length - 1" />
        </span>
      </h1>

      <p class="hero-subtext anim-fade-up" style="animation-delay:0.25s">
        {{ profile?.hero_subtext || 'Based in Bangkok, Thailand' }}
      </p>

      <div class="hero-cta stagger anim-fade-up" style="animation-delay:0.35s">
        <a href="#work" class="btn btn-primary">View Work</a>
        <a href="#contact" class="btn btn-ghost">Get in Touch</a>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="scroll-indicator anim-fade-in" style="animation-delay:1s">
      <div class="scroll-line" />
      <span>Scroll</span>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'

const props = defineProps({ profile: Object })

const heroRef = ref(null)
const canvasRef = ref(null)

// Parse headline into lines
const headlineLines = computed(() => {
  const text = props.profile?.hero_headline || 'Designing\nExperiences'
  return text.split('\n')
})

// ── Three.js Particle System ──────────────────────────────────────────────
let renderer, scene, camera, particles, animId

function initThree() {
  const canvas = canvasRef.value
  if (!canvas) return

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)

  scene = new THREE.Scene()

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.z = 5

  // Particle geometry
  const count = 1500
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 20
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20

    // Warm gold accent dots
    const r = Math.random() > 0.8 ? 0.83 : 0.25
    const g = Math.random() > 0.8 ? 0.66 : 0.25
    const b = Math.random() > 0.8 ? 0.26 : 0.25
    colors[i * 3 + 0] = r
    colors[i * 3 + 1] = g
    colors[i * 3 + 2] = b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

  const material = new THREE.PointsMaterial({
    size: 0.03,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    sizeAttenuation: true
  })

  particles = new THREE.Points(geometry, material)
  scene.add(particles)

  animate()
}

let mouse = { x: 0, y: 0 }

function onMouseMove(e) {
  mouse.x = (e.clientX / window.innerWidth - 0.5) * 0.5
  mouse.y = -(e.clientY / window.innerHeight - 0.5) * 0.5
}

function animate() {
  animId = requestAnimationFrame(animate)
  const t = Date.now() * 0.0001

  if (particles) {
    particles.rotation.x = t * 0.5 + mouse.y * 0.3
    particles.rotation.y = t * 0.3 + mouse.x * 0.3
  }

  renderer?.render(scene, camera)
}

function onResize() {
  if (!renderer) return
  renderer.setSize(window.innerWidth, window.innerHeight)
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
}

onMounted(() => {
  initThree()
  window.addEventListener('resize', onResize)
  window.addEventListener('mousemove', onMouseMove)
})

onUnmounted(() => {
  cancelAnimationFrame(animId)
  renderer?.dispose()
  window.removeEventListener('resize', onResize)
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<style scoped>
.hero {
  position: relative;
  height: 100vh;
  min-height: 700px;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero-canvas {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  z-index: var(--z-behind);
}

.hero-content {
  position: relative;
  z-index: var(--z-content);
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-6);
  padding-top: var(--nav-height);
}

.hero-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  margin-bottom: var(--space-6);
}
.dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: var(--color-accent);
  animation: float 3s ease-in-out infinite;
}

.hero-headline {
  color: var(--color-text-strong);
  margin-bottom: var(--space-6);
  font-style: italic;
  max-width: 900px;
}

.hero-subtext {
  font-size: 1.125rem;
  color: var(--color-text-muted);
  margin-bottom: var(--space-10);
  max-width: 500px;
}

.hero-cta {
  display: flex;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.scroll-indicator {
  position: absolute;
  bottom: var(--space-8);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-muted);
  font-size: 0.6875rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}
.scroll-line {
  width: 1px;
  height: 48px;
  background: linear-gradient(to bottom, var(--color-border), transparent);
  animation: float 2s ease-in-out infinite;
}

@media (max-width: 768px) {
  .hero-headline { font-size: clamp(2.5rem, 10vw, 4rem); }
}
</style>
