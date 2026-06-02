<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1 class="app-title" @click="router.push('/books')">Library Manager</h1>
      <nav class="app-nav">
        <router-link to="/books" class="nav-link">Books</router-link>
        <router-link to="/books/add" class="nav-link">Add Book</router-link>
        <a
          href="http://localhost:3001/api-docs"
          target="_blank"
          class="nav-link api-docs"
        >API Docs</a>
      </nav>
    </header>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #fff;
  color: #333;
  line-height: 1.5;
}
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #eee;
}
.app-title {
  font-size: 1.25rem;
  cursor: pointer;
}
.app-nav {
  display: flex;
  gap: 0.75rem;
  align-items: center;
}
.nav-link {
  padding: 0.4rem 0.75rem;
  text-decoration: none;
  color: #333;
  border-radius: 4px;
  font-size: 0.875rem;
}
.nav-link:hover {
  background: #f0f0f0;
}
.nav-link.api-docs {
  background: #3498db;
  color: #fff;
}
.nav-link.api-docs:hover {
  background: #2980b9;
}
</style>
