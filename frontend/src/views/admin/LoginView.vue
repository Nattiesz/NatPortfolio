<template>
  <div class="login-page">
    <div class="login-card anim-scale-in">
      <!-- Header -->
      <div class="login-header">
        <div class="login-logo">✦</div>
        <h1 class="login-title">Admin</h1>
        <p class="login-sub">Portfolio Management</p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label class="form-label" for="username">Username</label>
          <input
            id="username"
            v-model="form.username"
            type="text"
            class="form-input"
            placeholder="admin"
            autocomplete="username"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="password">Password</label>
          <div class="input-wrapper">
            <input
              id="password"
              v-model="form.password"
              :type="showPw ? 'text' : 'password'"
              class="form-input"
              placeholder="••••••••"
              autocomplete="current-password"
              required
            />
            <button type="button" class="pw-toggle" @click="showPw = !showPw">
              {{ showPw ? '🙈' : '👁' }}
            </button>
          </div>
        </div>

        <p v-if="error" class="login-error">{{ error }}</p>

        <button type="submit" class="btn btn-primary login-btn" :disabled="loading">
          <span v-if="loading" class="spinner" />
          <span v-else>Sign In</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const auth = useAuthStore()
const adminPath = import.meta.env.VITE_ADMIN_PATH || 'nat-studio'

const form = ref({ username: '', password: '' })
const error = ref('')
const loading = ref(false)
const showPw = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(form.value.username, form.value.password)
    router.push(`/${adminPath}/dashboard`)
  } catch (err) {
    error.value = err.response?.data?.error || 'Login failed. Check your credentials.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  padding: var(--space-4);
}
.login-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-10) var(--space-8);
  width: 100%;
  max-width: 420px;
}
.login-header { text-align: center; margin-bottom: var(--space-8); }
.login-logo { font-size: 2rem; color: var(--color-accent); margin-bottom: var(--space-3); }
.login-title { font-size: 1.75rem; color: var(--color-text-strong); margin-bottom: var(--space-1); }
.login-sub { font-size: 0.875rem; color: var(--color-text-muted); }
.login-form { display: flex; flex-direction: column; gap: var(--space-4); }
.input-wrapper { position: relative; }
.input-wrapper .form-input { padding-right: 3rem; }
.pw-toggle {
  position: absolute;
  right: var(--space-3);
  top: 50%; transform: translateY(-50%);
  background: none; border: none;
  cursor: pointer; font-size: 1rem;
  line-height: 1;
}
.login-error {
  font-size: 0.875rem;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-4);
}
.login-btn { width: 100%; justify-content: center; padding: var(--space-4); font-size: 1rem; }
.login-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
.spinner {
  width: 18px; height: 18px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
</style>
