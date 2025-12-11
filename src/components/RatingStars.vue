<template>
  <div class="rating-stars">
    <div class="stars">
      <button
        v-for="star in 5"
        :key="star"
        @click="setRating(star)"
        @mouseenter="hoverRating = star"
        @mouseleave="hoverRating = 0"
        class="star-btn"
        :disabled="!editable"
      >
        <Icon
          :icon="star <= (hoverRating || modelValue) ? 'ph:star-fill' : 'ph:star'"
          width="24"
          :class="{ active: star <= (hoverRating || modelValue) }"
        />
      </button>
    </div>
    <span v-if="modelValue" class="rating-value">{{ modelValue }}/5</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Icon } from '@iconify/vue'

const props = defineProps({
  modelValue: {
    type: Number,
    default: 0
  },
  editable: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue'])

const hoverRating = ref(0)

const setRating = (rating) => {
  if (props.editable) {
    emit('update:modelValue', rating)
  }
}
</script>

<style scoped>
.rating-stars {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.stars {
  display: flex;
  gap: 0.3rem;
}

.star-btn {
  background: transparent;
  border: none;
  padding: 0.2rem;
  cursor: pointer;
  color: #666;
  transition: transform 0.2s;
}

.star-btn:not(:disabled):hover {
  transform: scale(1.2);
}

.star-btn:disabled {
  cursor: default;
}

.star-btn .active {
  color: #ffd700;
}

.rating-value {
  color: #ffd700;
  font-weight: 600;
  font-size: 1.1rem;
}
</style>