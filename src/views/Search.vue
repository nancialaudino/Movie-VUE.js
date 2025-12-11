<template>
  <div class="search-page">
    <h1>
      <Icon icon="ph:magnifying-glass" width="40" />
      Rechercher des films
    </h1>

    <div class="search-bar">
      <Icon icon="ph:magnifying-glass" width="24" class="search-icon" />
      <input
        v-model="searchQuery"
        @input="handleSearch"
        type="text"
        placeholder="Rechercher par titre, genre, acteur..."
        class="search-input"
      />
      <button v-if="searchQuery" @click="clearSearch" class="clear-btn">
        <Icon icon="ph:x" width="20" />
      </button>
    </div>

    <div v-if="loading" class="loading">
      <Icon icon="ph:circle-notch" width="48" class="spinner" />
      <p>Recherche en cours...</p>
    </div>

    <div v-else-if="searchQuery && results.length === 0" class="no-results">
      <Icon icon="ph:film-slate-duotone" width="64" />
      <p>Aucun film trouvé pour "{{ searchQuery }}"</p>
    </div>

    <div v-else-if="results.length > 0" class="results-section">
      <p class="results-count">
        {{ totalItems }} résultat{{ totalItems > 1 ? 's' : '' }} trouvé{{ totalItems > 1 ? 's' : '' }}
      </p>

      <div class="movies-grid">
        <MovieCard
          v-for="film in results"
          :key="film['@id']"
          :movie="film"
        />
      </div>

      <Pagination
        v-if="totalItems > itemsPerPage"
        :total-items="totalItems"
        :items-per-page="itemsPerPage"
        :current-page="currentPage"
        @page-changed="changePage"
      />
    </div>

    <div v-else class="empty-state">
      <Icon icon="ph:magnifying-glass-plus" width="64" />
      <p>Commencez à taper pour rechercher des films</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import MovieCard from '../components/MovieCard.vue'
import Pagination from '../components/Pagination.vue'
import api from '../services/api'

const searchQuery = ref('')
const results = ref([])
const loading = ref(false)
const currentPage = ref(1)
const itemsPerPage = ref(12)
const totalItems = ref(0)

let searchTimeout = null

const handleSearch = () => {
  clearTimeout(searchTimeout)

  if (!searchQuery.value.trim()) {
    results.value = []
    totalItems.value = 0
    return
  }

  searchTimeout = setTimeout(() => {
    performSearch(1)
  }, 500) // Debounce de 500ms
}

const performSearch = async (page = 1) => {
  loading.value = true

  try {
    const res = await api.get('/movies', {
      params: {
        title: searchQuery.value,
        page: page,
        itemsPerPage: itemsPerPage.value
      }
    })

    results.value = res.data['hydra:member'] || res.data.member || []
    totalItems.value = res.data['hydra:totalItems'] || res.data.totalItems || results.value.length
    currentPage.value = page

  } catch (err) {
    console.error('Erreur recherche:', err)
    results.value = []
    totalItems.value = 0
  } finally {
    loading.value = false
  }
}

const changePage = (page) => {
  performSearch(page)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const clearSearch = () => {
  searchQuery.value = ''
  results.value = []
  totalItems.value = 0
}
</script>

<style scoped>
.search-page {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-bar {
  position: relative;
  max-width: 600px;
  margin: 0 auto 3rem;
}

.search-icon {
  position: absolute;
  left: 1.2rem;
  top: 50%;
  transform: translateY(-50%);
  color: #666;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 1rem 3rem 1rem 3.5rem;
  font-size: 1.1rem;
  border-radius: 12px;
  border: 2px solid #333;
  background-color: #1a1a1a;
  transition: border-color 0.3s;
}

.search-input:focus {
  border-color: #646cff;
}

.clear-btn {
  position: absolute;
  right: 0.5rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  padding: 0.5rem;
  color: #666;
  cursor: pointer;
}

.clear-btn:hover {
  color: white;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin: 4rem 0;
  color: #999;
}

.spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.no-results,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin: 4rem 0;
  color: #999;
}

.results-section {
  margin-top: 2rem;
}

.results-count {
  color: #999;
  margin-bottom: 1.5rem;
  font-size: 1rem;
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

  .search-input {
    font-size: 1rem;
  }
}
</style>