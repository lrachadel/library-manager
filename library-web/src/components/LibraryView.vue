<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import * as api from '@/api/books'
import type { Book, CreateBookPayload } from '@/api/books'
import BookForm from '@/components/BookForm.vue'
import BookList from '@/components/BookList.vue'

const books = ref<Book[]>([])
const loading = ref(false)
const error = ref('')
const searchQuery = ref('')
const sortAsc = ref(true)

const filteredBooks = computed(() => {
  let result = books.value

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter((b) => b.title.toLowerCase().includes(q))
  }

  return [...result].sort((a, b) =>
    sortAsc.value ? a.year - b.year : b.year - a.year
  )
})

async function loadBooks() {
  loading.value = true
  error.value = ''
  try {
    books.value = await api.fetchBooks()
  } catch {
    error.value = 'Failed to load books. Please try again.'
  } finally {
    loading.value = false
  }
}

async function handleCreate(payload: CreateBookPayload) {
  error.value = ''
  try {
    await api.createBook(payload)
    await loadBooks()
  } catch {
    error.value = 'Failed to create book. Please try again.'
  }
}

async function handleDelete(id: string) {
  error.value = ''
  try {
    await api.deleteBook(id)
    await loadBooks()
  } catch {
    error.value = 'Failed to delete book. Please try again.'
  }
}

onMounted(loadBooks)
</script>

<template>
  <div class="library">
    <div class="header">
      <h1>Library Manager</h1>
      <a href="http://localhost:3001/api-docs" target="_blank" class="api-docs-btn">
        API Docs
      </a>
    </div>

    <BookForm @submit="handleCreate" />

    <div class="controls">
      <input
        v-model="searchQuery"
        class="search-input"
        type="text"
        placeholder="Search by title..."
      />
      <button class="sort-btn" @click="sortAsc = !sortAsc">
        Year {{ sortAsc ? '↑' : '↓' }}
      </button>
    </div>

    <p v-if="error" class="error-msg">
      {{ error }}
      <button class="retry-btn" @click="loadBooks">Retry</button>
    </p>

    <p v-if="loading" class="loading-msg">Loading...</p>

    <div v-else-if="!error">
      <BookList
        v-if="filteredBooks.length"
        :books="filteredBooks"
        @delete="handleDelete"
      />
      <p v-else class="empty-msg">
        {{ books.length === 0 ? 'No books found.' : 'No books match your search.' }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.library {
  max-width: 640px;
  margin: 0 auto;
  padding: 1rem;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}
.api-docs-btn {
  padding: 0.4rem 0.75rem;
  background: #3498db;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
  font-size: 0.875rem;
}
.api-docs-btn:hover {
  background: #2980b9;
}
.controls {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.search-input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.sort-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: #fff;
  cursor: pointer;
}
.sort-btn:hover {
  background: #f0f0f0;
}
.error-msg {
  color: #e74c3c;
  background: #fdecea;
  padding: 0.75rem;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.retry-btn {
  padding: 0.3rem 0.6rem;
  background: #e74c3c;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.loading-msg {
  text-align: center;
  color: #888;
}
.empty-msg {
  text-align: center;
  color: #888;
}

@media (max-width: 768px) {
  .library {
    padding: 0.5rem;
  }
  .controls {
    flex-direction: column;
  }
}
</style>
