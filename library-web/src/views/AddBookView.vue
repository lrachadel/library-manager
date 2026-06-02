<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import * as api from '@/api/books'
import type { CreateBookPayload } from '@/api/books'
import BookForm from '@/components/BookForm.vue'

const router = useRouter()
const error = ref('')
const success = ref(false)

async function handleCreate(payload: CreateBookPayload) {
  error.value = ''
  success.value = false
  try {
    await api.createBook(payload)
    success.value = true
    setTimeout(() => router.push('/books'), 1000)
  } catch {
    error.value = 'Failed to create book. Please try again.'
  }
}
</script>

<template>
  <div class="add-book-view">
    <BookForm @submit="handleCreate" />

    <p v-if="error" class="error-msg">{{ error }}</p>
    <p v-if="success" class="success-msg">Book created! Redirecting...</p>
  </div>
</template>

<style scoped>
.add-book-view {
  max-width: 640px;
  margin: 0 auto;
  padding: 1rem;
}
.error-msg {
  color: #e74c3c;
  background: #fdecea;
  padding: 0.75rem;
  border-radius: 4px;
  margin-top: 1rem;
}
.success-msg {
  color: #27ae60;
  background: #eafaf1;
  padding: 0.75rem;
  border-radius: 4px;
  margin-top: 1rem;
}
</style>
