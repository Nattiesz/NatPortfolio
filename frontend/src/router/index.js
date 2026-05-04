import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

// ── Public Views ──────────────────────────────────────────────────────────
const HomeView = () => import('@/views/public/HomeView.vue')
const ProjectView = () => import('@/views/public/ProjectView.vue')
const NotFound = () => import('@/views/public/NotFound.vue')

// ── Admin Views ───────────────────────────────────────────────────────────
const LoginView = () => import('@/views/admin/LoginView.vue')
const DashboardView = () => import('@/views/admin/DashboardView.vue')
const ProjectsAdminView = () => import('@/views/admin/ProjectsView.vue')
const ProjectFormView = () => import('@/views/admin/ProjectFormView.vue')
const CategoriesView = () => import('@/views/admin/CategoriesView.vue')
const SkillsView = () => import('@/views/admin/SkillsView.vue')
const ProfileView = () => import('@/views/admin/ProfileView.vue')
const MediaView = () => import('@/views/admin/MediaView.vue')

// Admin path from env (secret URL, default: nat-studio)
const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || 'nat-studio'

const routes = [
  // ── Public ───────────────────────────────────────────────────────────
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/project/:slug',
    name: 'Project',
    component: ProjectView,
    props: true
  },

  // ── Admin ─────────────────────────────────────────────────────────────
  {
    path: `/${ADMIN_PATH}/login`,
    name: 'AdminLogin',
    component: LoginView,
    meta: { guestOnly: true }
  },
  {
    path: `/${ADMIN_PATH}`,
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: `/${ADMIN_PATH}/dashboard` },
      { path: 'dashboard', name: 'Dashboard', component: DashboardView },
      { path: 'projects', name: 'AdminProjects', component: ProjectsAdminView },
      { path: 'projects/new', name: 'ProjectNew', component: ProjectFormView },
      { path: 'projects/:id/edit', name: 'ProjectEdit', component: ProjectFormView, props: true },
      { path: 'categories', name: 'AdminCategories', component: CategoriesView },
      { path: 'skills', name: 'AdminSkills', component: SkillsView },
      { path: 'profile', name: 'AdminProfile', component: ProfileView },
      { path: 'media', name: 'AdminMedia', component: MediaView }
    ]
  },

  // ── 404 ───────────────────────────────────────────────────────────────
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, behavior: 'smooth' }
  }
})

// Disable browser native scroll restoration to always start at top
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

// ── Navigation Guards ─────────────────────────────────────────────────────
router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (!auth.checked) await auth.checkAuth()

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    return { name: 'AdminLogin' }
  }

  if (to.meta.guestOnly && auth.isLoggedIn) {
    return { name: 'Dashboard' }
  }
})

export default router
