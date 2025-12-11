<template>
  <div class="film-card">
    <div class="card-content">
      <h3 class="title">{{ movie.title }}</h3>

      <div class="meta">
        <span v-if="movie.year" class="year">
          <Icon icon="ph:calendar" width="16" />
          {{ movie.year }}
        </span>

        <span v-if="movie.averageRating" class="rating">
          <Icon icon="ph:star-fill" width="16" />
          {{ movie.averageRating.toFixed(1) }}
        </span>
      </div>

      <p class="plot">
        {{ movie.plot || 'Résumé non disponible' }}
      </p>
    </div>

    <router-link class="details-link" :to="`/film/${movieId}`">
      Voir les détails
      <Icon icon="ph:arrow-right" width="16" />
    </router-link>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const movieId = computed(() => {
  return props.movie['@id']
    ? props.movie['@id'].split('/').pop()
    : props.movie.id
})
</script>

<style scoped>
.film-card {
  background-color: #1e1e1e;
  border-radius: 12px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
  border: 1px solid #2a2a2a;
  min-height: 240px;
}

.film-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  border-color: #646cff;
}

.card-content {
  flex: 1;
}

.title {
  color: white;
  font-size: 1.2rem;
  font-weight: 600;
  margin-bottom: 0.8rem;
  line-height: 1.3;
}

.meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.8rem;
  font-size: 0.85rem;
  color: #999;
}

.meta span {
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.rating {
  color: #ffd700;
}

.plot {
  font-size: 0.9rem;
  color: #bdbdbd;
  line-height: 1.5;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.details-link {
  color: #646cff;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  align-self: flex-start;
  margin-top: auto;
}

.details-link:hover {
  color: #535bf2;
}
</style>