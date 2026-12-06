const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

const books = [
  {
    id: 1,
    title: 'Introducción a la programación',
    author: 'Ana López',
    category: 'Programación',
  },
  {
    id: 2,
    title: 'Angular para principiantes',
    author: 'Carlos García',
    category: 'Desarrollo web',
  },
  {
    id: 3,
    title: 'NativeScript móvil',
    author: 'Laura Martínez',
    category: 'Mobile',
  },
  {
    id: 4,
    title: 'Redux y manejo de estado',
    author: 'Pedro Sánchez',
    category: 'Programación',
  },
  {
    id: 5,
    title: 'Bases de datos modernas',
    author: 'María Torres',
    category: 'Bases de datos',
  },
  {
    id: 6,
    title: 'Desarrollo con Express',
    author: 'Jorge Ramírez',
    category: 'Backend',
  },
]

app.get('/api/books', (req, res) => {
  const query = (req.query.search || '').toString().toLowerCase().trim()

  const results = query
    ? books.filter(
        (book) =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.category.toLowerCase().includes(query),
      )
    : books

  res.json(results)
})

app.get('/', (req, res) => {
  res.json({
    message: 'API de libros funcionando correctamente',
  })
})

app.listen(PORT, () => {
  console.log(`API Express ejecutándose en http://localhost:${PORT}`)
})
