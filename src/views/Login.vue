<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-header">
        <Icon icon="ph:user-circle" width="64" />
        <h1>Connexion</h1>
        <p>Connectez-vous pour noter les films</p>
      </div>

      <form @submit.prevent="login" class="login-form">
        <div class="form-group">
          <label for="email">
            <Icon icon="ph:envelope" width="20" />
            Email
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="votre@email.com"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">
            <Icon icon="ph:lock" width="20" />
            Mot de passe
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="••••••••"
            required
          />
        </div>

        <button type="submit" class="submit-btn" :disabled="loading">
          <Icon v-if="loading" icon="ph:circle-notch" width="20" class="spinner" />
          <Icon v-else icon="ph:sign-in" width="20" />
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>

        <p v-if="error" class="error-message">
          <Icon icon="ph:warning" width="20" />
          {{ error }}
        </p>

        <p v-if="success" class="success-message">
          <Icon icon="ph:check-circle" width="20" />
          {{ success }}
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import api from '../services/api'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

const login = async () => {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    const res = await api.post('/auth', {
      email: email.value,
      password: password.value
    })

    localStorage.setItem('jwt', res.data.token)
    success.value = 'Connexion réussie ! Redirection...'

    setTimeout(() => {
      router.push('/')
    }, 1500)

  } catch (err) {
    console.error('Erreur connexion:', err)
    error.value = 'Email ou mot de passe incorrect'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
}

.login-container {
  background-color: #1a1a1a;
  border-radius: 16px;
  padding: 3rem;
  max-width: 450px;
  width: 100%;
  border: 1px solid #2a2a2a;
}

.login-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.login-header h1 {
  margin: 1rem 0 0.5rem;
  font-size: 2rem;
}

.login-header p {
  color: #999;
  font-size: 1rem;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #bdbdbd;
  font-weight: 500;
  font-size: 0.95rem;
}

.form-group input {
  width: 100%;
  padding: 0.9em 1.2em;
  font-size: 1rem;
}

.submit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.9em 1.5em;
  font-size: 1.05rem;
  background-color: #646cff;
  color: white;
  border: none;
  margin-top: 0.5rem;
}

.submit-btn:hover:not(:disabled) {
  background-color: #535bf2;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-message,
.success-message {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem;
  border-radius: 8px;
  font-size: 0.95rem;
}

.error-message {
  background-color: rgba(255, 107, 107, 0.1);
  color: #ff6b6b;
  border: 1px solid rgba(255, 107, 107, 0.3);
}

.success-message {
  background-color: rgba(76, 175, 80, 0.1);
  color: #4caf50;
  border: 1px solid rgba(76, 175, 80, 0.3);
}

@media (max-width: 768px) {
  .login-container {
    padding: 2rem;
  }
}
</style>