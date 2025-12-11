<template>
  <div class="movie-detail-page">
    <button @click="goBack" class="back-btn">
      <Icon icon="ph:arrow-left" width="20" />
      Retour
    </button>

    <div v-if="loading" class="loading">
      <Icon icon="ph:circle-notch" width="48" class="spinner" />
      <p>Chargement du film...</p>
    </div>

    <div v-else-if="error" class="error">
      <Icon icon="ph:warning-circle" width="48" />
      <p>{{ error }}</p>
    </div>

    <div v-else-if="film" class="movie-detail">
      <h1 class="title">{{ film.title }}</h1>

      <div class="meta-info">
        <span v-if="film.year" class="meta-item">
          <Icon icon="ph:calendar" width="20" />
          {{ film.year }}
        </span>

        <span v-if="film.averageRating" class="meta-item">
          <Icon icon="ph:star-fill" width="20" />
          {{ film.averageRating.toFixed(1) }} / 5
        </span>

        <span v-if="film.ratingCount" class="meta-item">
          <Icon icon="ph:users" width="20" />
          {{ film.ratingCount }} avis
        </span>
      </div>

      <div class="rating-section" v-if="isLoggedIn">
        <h3>Votre note</h3>
        <RatingStars v-model="userRating" @update:model-value="submitRating" />
        <p v-if="ratingMessage" class="rating-message">{{ ratingMessage }}</p>
      </div>

      <div v-else class="login-prompt">
        <Icon icon="ph:info" width="20" />
        <router-link to="/login">Connectez-vous</router-link> pour noter ce film
      </div>

      <div class="content-section">
        <h2>Synopsis</h2>
        <p class="plot">
          {{ film.fullPlot || film.plot || 'Synopsis non disponible' }}
        </p>
      </div>

      <div class="details-grid">
        <div v-if="film.countries?.length" class="detail-card">
          <h3>
            <Icon icon="ph:globe" width="24" />
            Pays
          </h3>
          <p>{{ film.countries.join(', ') }}</p>
        </div>

        <div v-if="film.genres?.length" class="detail-card">
          <h3>
            <Icon icon="ph:film-strip" width="24" />
            Genres
          </h3>
          <div class="genre-tags">
            <span v-for="genre in film.genres" :key="genre.name || genre" class="genre-tag">
              {{ genre.name || genre.label || genre }}
            </span>
          </div>
        </div>

        <div v-if="film.cast?.length" class="detail-card full-width">
          <h3>
            <Icon icon="ph:users-three" width="24" />
            Distribution
          </h3>
          <p>{{ film.cast.slice(0, 15).join(', ') }}</p>
        </div>

        <div v-if="film.directors?.length" class="detail-card">
          <h3>
            <Icon icon="ph:film-script" width="24" />
            Réalisateur{{ film.directors.length > 1 ? 's' : '' }}
          </h3>
          <p>{{ film.directors.join(', ') }}</p>
        </div>

        <div v-if="film.runtime" class="detail-card">
          <h3>
            <Icon icon="ph:clock" width="24" />
            Durée
          </h3>
          <p>{{ film.runtime }} minutes</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import RatingStars from '../components/RatingStars.vue'
import api from '../services/api'

const route = useRoute()
const router = useRouter()
const film = ref(null)
const loading = ref(true)
const error = ref(null)
const userRating = ref(0)
const ratingMessage = ref('')

const isLoggedIn = computed(() => !!localStorage.getItem('jwt'))

const fetchMovie = async () => {
  loading.value = true
  error.value = null

  try {
    const res = await api.get(`/movies/${route.params.id}`)
    film.value = res.data

    // Carregar avaliação do usuário se logado
    if (isLoggedIn.value) {
      await fetchUserRating()
    }
  } catch (err) {
    console.error('Erreur détail film:', err)
    error.value = 'Impossible de charger les détails du film.'
  } finally {
    loading.value = false
  }
}

const fetchUserRating = async () => {
  try {
    const res = await api.get(`/movies/${route.params.id}/ratings`)
    if (res.data && res.data.length > 0) {
      userRating.value = res.data[0].value
    }
  } catch (err) {
    console.error('Erreur chargement note:', err)
  }
}

const submitRating = async (rating) => {
  try {
    await api.post(`/movies/${route.params.id}/rate`, {
      value: rating
    })
    ratingMessage.value = 'Note enregistrée avec succès !'
    setTimeout(() => ratingMessage.value = '', 3000)

    // Recharger le film pour mettre à jour la moyenne
    fetchMovie()
  } catch (err) {
    console.error('Erreur soumission note:', err)
    ratingMessage.value = 'Erreur lors de l\'enregistrement de la note'
    setTimeout(() => ratingMessage.value = '', 3000)
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  fetchMovie()
})
</script>

<style scoped>
.movie-detail-page {
  max-width: 900px;
  margin: 0 auto;
}

.back-btn {
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.loading,
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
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

.error {
  color: #ff6b6b;
}

.movie-detail {
  background-color: #1a1a1a;
  border-radius: 16px;
  padding: 2.5rem;
  border: 1px solid #2a2a2a;
}

.title {
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: white;
}

.meta-info {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #333;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #999;
  font-size: 1rem;
}

.rating-section {
  background-color: #252525;
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.rating-section h3 {
  margin-bottom: 1rem;
  color: white;
}

.rating-message {
  margin-top: 1rem;
  color: #4caf50;
  font-size: 0.9rem;
}

.login-prompt {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 1.5rem;
  background-color: #252525;
  border-radius: 8px;
  margin-bottom: 2rem;
  color: #999;
}

.login-prompt a {
  color: #646cff;
  font-weight: 600;
}

.content-section {
  margin-bottom: 2.5rem;
}

.content-section h2 {
color: white;
margin-bottom: 1rem;
font-size: 1.5rem;
}
.plot {
color: #bdbdbd;
line-height: 1.8;
font-size: 1.05rem;
}
.details-grid {
display: grid;
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
gap: 1.5rem;
}
.detail-card {
background-color: #252525;
padding: 1.5rem;
border-radius: 12px;
}
.detail-card.full-width {
grid-column: 1 / -1;
}
.detail-card h3 {
display: flex;
align-items: center;
gap: 0.6rem;
color: white;
margin-bottom: 0.8rem;
font-size: 1.1rem;
}
.detail-card p {
color: #bdbdbd;
line-height: 1.6;
}
.genre-tags {
display: flex;
flex-wrap: wrap;
gap: 0.6rem;
}
.genre-tag {
background-color: #1a1a1a;
color: #646cff;
padding: 0.4rem 0.8rem;
border-radius: 6px;
font-size: 0.9rem;
font-weight: 500;
}
@media (max-width: 768px) {
.movie-detail {
padding: 1.5rem;
}
.title {
font-size: 2rem;
}
.details-grid {
grid-template-columns: 1fr;
}
}
</style>
