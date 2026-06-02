<script setup lang="ts">
import type { Book } from '@/api/books'

defineProps<{
  books: Book[]
}>()

const emit = defineEmits<{
  delete: [id: string]
}>()
</script>

<template>
  <div class="book-list">
    <div v-for="book in books" :key="book.id" class="book-card">
      <div class="book-info">
        <strong>{{ book.title }}</strong>
        <span>{{ book.author }} · {{ book.year }}</span>
      </div>
      <button class="delete-btn" @click="emit('delete', book.id)">
        Delete
      </button>
    </div>
  </div>
</template>

<style scoped>
.book-list {
  display: grid;
  gap: 0.75rem;
  grid-template-columns: 1fr;
}
@media (min-width: 769px) {
  .book-list {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
}
.book-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border: 1px solid #eee;
  border-radius: 8px;
  background: #fafafa;
}
.book-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.delete-btn {
  padding: 0.4rem 0.75rem;
  background: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.delete-btn:hover {
  background: #c0392b;
}
</style>
