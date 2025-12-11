<template>
  <div class="home">
    <div class="header-section">
      <h1>
        <Icon icon="ph:film-slate" width="40" />
        Liste des films
      </h1>
      <p class="subtitle">Découvrez notre collection de films</p>
    </div>

    <div v-if="loading" class="loading">
      <Icon icon="ph:circle-notch" width="48" class="spinner" />
      <p>Chargement des films...</p>
    </div>

    <div v-else-if="error" class="error">
      <Icon icon="ph:warning-circle" width="48" />
      <p>{{ error }}</p>
    </div>

    <template v-else>
      <div class="movies-grid">
        <MovieCard
          v-for="film in films"
          :key="film['@id']"
          :movie="film"
        />
      </div>

      <Pagination
        v-if="totalItems > 0"
        :total-items="totalItems"
        :items-per-page="itemsPerPage"
        :current-page="currentPage"
        @page-changed="changePage"
      />
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import MovieCard from '../components/MovieCard.vue'
import Pagination from '../components/Pagination.vue'
import api from '../services/api'

const films = ref([])
const loading = ref(true)
const error = ref(null)
const currentPage = ref(1)
const itemsPerPage = ref(12)
const totalItems = ref(0)

const fetchMovies = async (page = 1) => {
  loading.value = true
  error.value = null

  try {
    const res = await api.get('/movies', {
      params: {
        page: page,
        itemsPerPage: itemsPerPage.value
      }
    })

    films.value = res.data['hydra:member'] || res.data.member || []
    totalItems.value = res.data['hydra:totalItems'] || res.data.totalItems || films.value.length

  } catch (err) {
    console.error('Erreur API:', err)
    error.value = 'Impossible de charger les films. Veuillez réessayer.'
  } finally {
    loading.value = false
  }
}

const changePage = (page) => {
  currentPage.value = page
  fetchMovies(page)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  fetchMovies(1)
})
</script>

<style scoped>
.home {
  width: 100%;
}

.header-section {
  margin-bottom: 2.5rem;
  text-align: center;
}

.header-section h1 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #999;
  font-size: 1.1rem;
}

.loading,
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 4rem;
  color: #999;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error {
  color: #ff6b6b;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

@media (max-width: 768px) {
  .movies-grid {
    grid-template-columns: 1fr;
  }
}
</style>