<template>
  <div v-if="totalPages > 1" class="pagination">
    <button
      @click="changePage(1)"
      :disabled="currentPage <= 1"
      class="page-btn"
    >
      <Icon icon="ph:caret-double-left" width="18" />
    </button>

    <button
      @click="changePage(currentPage - 1)"
      :disabled="currentPage <= 1"
      class="page-btn"
    >
      <Icon icon="ph:caret-left" width="18" />
      Précédent
    </button>

    <span class="page-info">
      Page <strong>{{ currentPage }}</strong> sur <strong>{{ totalPages }}</strong>
    </span>

    <button
      @click="changePage(currentPage + 1)"
      :disabled="currentPage >= totalPages"
      class="page-btn"
    >
      Suivant
      <Icon icon="ph:caret-right" width="18" />
    </button>

    <button
      @click="changePage(totalPages)"
      :disabled="currentPage >= totalPages"
      class="page-btn"
    >
      <Icon icon="ph:caret-double-right" width="18" />
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps({
  totalItems: {
    type: Number,
    required: true
  },
  itemsPerPage: {
    type: Number,
    required: true
  },
  currentPage: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['page-changed'])

const totalPages = computed(() => {
  return Math.ceil(props.totalItems / props.itemsPerPage)
})

const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    emit('page-changed', page)
  }
}
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.8rem;
  margin: 3rem 0;
  flex-wrap: wrap;
}

.page-btn {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6em 1em;
}

.page-info {
  color: #bdbdbd;
  font-size: 0.95rem;
  padding: 0 0.5rem;
}

.page-info strong {
  color: white;
}
</style>