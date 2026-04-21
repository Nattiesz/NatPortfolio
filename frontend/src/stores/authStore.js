import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const checked = ref(false)

  const isLoggedIn = computed(() => !!user.value)

  async function checkAuth() {
    try {
      const res = await api.get('/auth/me')
      user.value = res.data.user
    } catch {
      user.value = null
    } finally {
      checked.value = true
    }
  }

  async function login(username, password) {
    const res = await api.post('/auth/login', { username, password })
    user.value = res.data.user
    return res.data
  }

  async function logout() {
    await api.post('/auth/logout')
    user.value = null
  }

  return { user, checked, isLoggedIn, checkAuth, login, logout }
})
