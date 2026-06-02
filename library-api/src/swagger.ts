import swaggerJsdoc from 'swagger-jsdoc'

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Library Manager API',
      version: '1.0.0',
      description: 'REST API for managing a book library',
    },
    servers: [{ url: 'http://localhost:3001' }],
    components: {
      schemas: {
        Book: {
          type: 'object',
          required: ['id', 'title', 'author', 'year'],
          properties: {
            id: { type: 'string', description: 'Unique identifier' },
            title: { type: 'string', example: 'Dom Casmurro' },
            author: { type: 'string', example: 'Machado de Assis' },
            year: { type: 'integer', example: 1899 },
          },
        },
      },
    },
  },
  apis: ['./src/**/*.ts'],
}

export const swaggerSpec = swaggerJsdoc(options)
