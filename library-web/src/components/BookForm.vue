<script setup lang="ts">
import { ref } from 'vue'
import type { CreateBookPayload } from '@/api/books'

const emit = defineEmits<{
  submit: [payload: CreateBookPayload]
}>()

const title = ref('')
const author = ref('')
const year = ref<number | ''>('')

function handleSubmit() {
  if (!title.value || !author.value || year.value === '') return
  emit('submit', {
    title: title.value,
    author: author.value,
    year: Number(year.value),
  })
  title.value = ''
  author.value = ''
  year.value = ''
}
</script>

<template>
  <form class="book-form" @submit.prevent="handleSubmit">
    <h2>Add Book</h2>
    <input v-model="title" placeholder="Title" required />
    <input v-model="author" placeholder="Author" required />
    <input v-model.number="year" type="number" placeholder="Year" required />
    <button type="submit">Add</button>
  </form>
</template>

<style scoped>
.book-form {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 1rem;
}
.book-form h2 {
  margin: 0;
}
.book-form input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.book-form button {
  padding: 0.5rem;
  background: #42b883;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.book-form button:hover {
  background: #38a073;
}
</style>
