[English](#library-manager) | [Português](#gerenciador-de-biblioteca)

---

# Library Manager

A full-stack library management application with a **Node.js + TypeScript REST API** backend and a **Vue.js + TypeScript** frontend.

## Prerequisites

- **Node.js** v20.19.0+ or v22.12.0+
- **npm** (ships with Node.js)

## Project Structure

```
library-manager/
├── library-api/     # Backend REST API (Express.js + TypeScript)
│   └── src/
│       ├── index.ts           # Server entry point (port 3001)
│       ├── swagger.ts         # OpenAPI 3.0 config
│       ├── types.ts           # Book data model
│       ├── routes/books.ts    # API route handlers
│       └── services/books.ts  # In-memory data service
├── library-web/     # Frontend SPA (Vue 3 + Vite + TypeScript)
│   └── src/
│       ├── main.ts            # App bootstrap (mounts router)
│       ├── App.vue            # Root component (header, nav, router-view)
│       ├── router/index.ts    # Vue Router (/, /books, /books/add)
│       ├── api/books.ts       # API client (fetch, create, delete)
│       ├── views/             # Page-level route views
│       │   ├── BooksView.vue  # Book listing with search, sort, delete
│       │   └── AddBookView.vue# Add-book form view
│       ├── components/        # Reusable UI components
│       │   ├── BookList.vue   # Book card grid (responsive)
│       │   └── BookForm.vue   # Add-book form
│       └── __tests__/         # Unit tests (Vitest)
└── openspec/        # Specification-driven development docs
    ├── specs/                 # Feature specifications
    └── changes/               # Change proposals
```

## Architecture

### Routing

The frontend uses **Vue Router** with HTML5 history mode. The root `/` redirects to `/books`.

| Path          | Name      | Component      | Description                     |
| ------------- | --------- | -------------- | ------------------------------- |
| `/`           | —         | (redirect)     | Redirects to `/books`           |
| `/books`      | `books`   | `BooksView`    | Book listing, search, sort, del |
| `/books/add`  | `add-book`| `AddBookView`  | Add-book form                   |

### Component Hierarchy

```
App.vue (shell — header & navigation)
 └── <router-view>
      ├── BooksView.vue   — listing, search, sort, delete
      │    └── BookList.vue — responsive card grid
      └── AddBookView.vue  — form page
           └── BookForm.vue — title, author, year inputs
```

### Data Flow

```
[Browser] → Vue Router → BooksView / AddBookView
                              ↓ (fetch API)
                   api/books.ts (HTTP client)
                              ↓
          http://localhost:3001/api/books
                              ↓
                Express.js REST API (library-api)
                              ↓
              routes/books.ts → services/books.ts (in-memory)
```

All filtering (search by title, sort by year) is done client-side via Vue computed properties.

### Responsive Design

- **Desktop (>768px):** Book cards display in a multi-column CSS Grid (`repeat(auto-fill, minmax(280px, 1fr))`).
- **Mobile (≤768px):** Layout stacks vertically in a single column. Controls (search, sort) also stack.

## Getting Started

### Backend (library-api)

```bash
cd library-api
npm install
npm run dev
```

The API server starts on **http://localhost:3001** with the following endpoints:

| Method | Endpoint                | Description         |
| ------ | ----------------------- | ------------------- |
| GET    | `/api/books`            | List all books      |
| POST   | `/api/books/add-book`   | Create a new book   |
| DELETE | `/api/books/:id`        | Delete a book       |

### Frontend (library-web)

```bash
cd library-web
npm install
npm run dev
```

The dev server starts on **http://localhost:5173** (default Vite port).

> Both servers must run simultaneously for the full application to work. The frontend communicates with the backend at `http://localhost:3001/api/books`.

## Testing & Linting

```bash
# Frontend unit tests
cd library-web && npm run test:unit

# Lint all code
cd library-web && npm run lint

# Format source code
cd library-web && npm run format

# Type-check
cd library-web && npm run type-check

# Production build
cd library-web && npm run build
```

## Tech Stack

| Layer     | Technology                            | Role                                 |
| --------- | ------------------------------------- | ------------------------------------ |
| Backend   | Node.js, Express.js, TypeScript       | REST API server (CRUD, health, docs) |
| Frontend  | Vue 3, Vite, TypeScript               | SPA framework (components, reactivity)|
| Routing   | Vue Router                            | Client-side navigation (/, /books, /books/add) |
| Testing   | Vitest, jsdom, @vue/test-utils        | Unit and component tests             |
| API Docs  | swagger-jsdoc, swagger-ui-express     | Interactive OpenAPI 3.0 docs at /api-docs |
| Linting   | ESLint, Oxlint, Oxfmt                 | Code quality and formatting          |

---

# Gerenciador de Biblioteca

Uma aplicação full-stack de gerenciamento de biblioteca com **back-end em Node.js + TypeScript (REST API)** e **front-end em Vue.js + TypeScript**.

## Pré-requisitos

- **Node.js** v20.19.0+ ou v22.12.0+
- **npm** (acompanha o Node.js)

## Estrutura do Projeto

```
library-manager/
├── library-api/     # Back-end REST API (Express.js + TypeScript)
│   └── src/
│       ├── index.ts           # Ponto de entrada do servidor (porta 3001)
│       ├── swagger.ts         # Configuração OpenAPI 3.0
│       ├── types.ts           # Modelo de dados do livro
│       ├── routes/books.ts    # Manipuladores de rotas da API
│       └── services/books.ts  # Serviço de dados em memória
├── library-web/     # Front-end SPA (Vue 3 + Vite + TypeScript)
│   └── src/
│       ├── main.ts            # Inicialização (monta o router)
│       ├── App.vue            # Componente raiz (header, nav, router-view)
│       ├── router/index.ts    # Vue Router (/, /books, /books/add)
│       ├── api/books.ts       # Cliente da API (fetch, create, delete)
│       ├── views/             # Visões de rota
│       │   ├── BooksView.vue  # Listagem com busca, ordenação, exclusão
│       │   └── AddBookView.vue# Formulário de cadastro
│       ├── components/        # Componentes reutilizáveis
│       │   ├── BookList.vue   # Grade de cards (responsiva)
│       │   └── BookForm.vue   # Formulário de livro
│       └── __tests__/         # Testes unitários (Vitest)
└── openspec/        # Documentação spec-driven
    ├── specs/                 # Especificações de funcionalidades
    └── changes/               # Propostas de mudanças
```

## Arquitetura

### Rotas

O front-end usa **Vue Router** com modo history do HTML5. A raiz `/` redireciona para `/books`.

| Rota          | Nome       | Componente     | Descrição                      |
| ------------- | ---------- | -------------- | ------------------------------ |
| `/`           | —          | (redireciona)  | Redireciona para `/books`      |
| `/books`      | `books`    | `BooksView`    | Listagem, busca, ordenação, del|
| `/books/add`  | `add-book` | `AddBookView`  | Formulário de cadastro         |

### Hierarquia de Componentes

```
App.vue (shell — cabeçalho e navegação)
 └── <router-view>
      ├── BooksView.vue   — listagem, busca, ordenação, exclusão
      │    └── BookList.vue — grade de cards responsiva
      └── AddBookView.vue  — página de cadastro
           └── BookForm.vue — campos de título, autor, ano
```

### Fluxo de Dados

```
[Navegador] → Vue Router → BooksView / AddBookView
                              ↓ (fetch API)
                   api/books.ts (cliente HTTP)
                              ↓
          http://localhost:3001/api/books
                              ↓
                Express.js REST API (library-api)
                              ↓
              routes/books.ts → services/books.ts (memória)
```

Toda filtragem (busca por título, ordenação por ano) é feita no cliente via propriedades computadas do Vue.

### Design Responsivo

- **Desktop (>768px):** Cards de livros exibidos em grade CSS multicolunas (`repeat(auto-fill, minmax(280px, 1fr))`).
- **Mobile (≤768px):** Layout empilhado verticalmente em coluna única. Controles (busca, ordenação) também empilham.

## Primeiros Passos

### Back-end (library-api)

```bash
cd library-api
npm install
npm run dev
```

O servidor da API inicia em **http://localhost:3001** com os seguintes endpoints:

| Método | Endpoint                | Descrição            |
| ------ | ----------------------- | -------------------- |
| GET    | `/api/books`            | Listar todos os livros |
| POST   | `/api/books/add-book`   | Criar um novo livro  |
| DELETE | `/api/books/:id`        | Excluir um livro     |

### Front-end (library-web)

```bash
cd library-web
npm install
npm run dev
```

O servidor de desenvolvimento inicia em **http://localhost:5173** (porta padrão do Vite).

> Ambos os servidores devem estar rodando simultaneamente para o funcionamento completo da aplicação. O front-end se comunica com o back-end em `http://localhost:3001/api/books`.

## Testes & Linting

```bash
# Testes unitários do front-end
cd library-web && npm run test:unit

# Lint em todo o código
cd library-web && npm run lint

# Formatar código-fonte
cd library-web && npm run format

# Verificação de tipos
cd library-web && npm run type-check

# Build de produção
cd library-web && npm run build
```

## Stack Tecnológica

| Camada    | Tecnologia                             | Função                              |
| --------- | -------------------------------------- | ------------------------------------ |
| Back-end  | Node.js, Express.js, TypeScript        | Servidor REST API (CRUD, health, docs)|
| Front-end | Vue 3, Vite, TypeScript                | Framework SPA (componentes, reatividade)|
| Rotas     | Vue Router                             | Navegação cliente (/, /books, /books/add) |
| Testes    | Vitest, jsdom, @vue/test-utils         | Testes unitários e de componentes   |
| API Docs  | swagger-jsdoc, swagger-ui-express      | Documentação OpenAPI 3.0 interativa |
| Linting   | ESLint, Oxlint, Oxfmt                  | Qualidade e formatação de código    |