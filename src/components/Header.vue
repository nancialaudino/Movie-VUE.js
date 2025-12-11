<template>
  <header class="header">
    <div class="header-content">
      <router-link to="/" class="logo">
        <Icon icon="ph:film" width="32" />
        <span>CineVue</span>
      </router-link>

      <nav class="nav">
        <router-link to="/" class="nav-link">
          <Icon icon="ph:house" width="20" />
          Accueil
        </router-link>

        <router-link to="/search" class="nav-link">
          <Icon icon="ph:magnifying-glass" width="20" />
          Recherche
        </router-link>

        <router-link v-if="!isLoggedIn" to="/login" class="nav-link">
          <Icon icon="ph:sign-in" width="20" />
          Connexion
        </router-link>

        <button v-else @click="logout" class="nav-link logout-btn">
          <Icon icon="ph:sign-out" width="20" />
          Déconnexion
        </button>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'

const router = useRouter()
const isLoggedIn = ref(false)

const checkAuth = () => {
  isLoggedIn.value = !!localStorage.getItem('jwt')
}

const logout = () => {
  localStorage.removeItem('jwt')
  isLoggedIn.value = false
  router.push('/login')
}

onMounted(() => {
  checkAuth()
  // Vérifier l'auth à chaque changement de route
  router.afterEach(() => checkAuth())
})
</script>

<style scoped>
.header {
  background-color: #1a1a1a;
  border-bottom: 1px solid #333;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  text-decoration: none;
}

.logo:hover {
  color: #646cff;
}

.nav {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #bdbdbd;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-link:hover {
  color: white;
}

.logout-btn {
  background: transparent;
  border: none;
  padding: 0;
  font-size: 1rem;
}
</style>