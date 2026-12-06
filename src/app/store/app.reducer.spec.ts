import {
  clearReadingNow,
  readNow,
} from './app.actions'
import {
  appReducer,
} from './app.reducer'
import {
  initialAppState,
} from './app.state'

describe('appReducer', () => {
  const book = {
    id: 1,
    title: 'Libro de prueba',
    author: 'Autor de prueba',
    category: 'Programación',
  }

  it('debe agregar un libro al seleccionar Leer ahora', () => {
    const state = appReducer(
      initialAppState,
      readNow({ book }),
    )

    expect(state.readingNow.length).toBe(1)
    expect(state.readingNow[0]).toEqual(book)
  })

  it('no debe agregar dos veces el mismo libro', () => {
    const firstState = appReducer(
      initialAppState,
      readNow({ book }),
    )

    const secondState = appReducer(
      firstState,
      readNow({ book }),
    )

    expect(secondState.readingNow.length).toBe(1)
  })

  it('debe limpiar los libros de Leer ahora', () => {
    const stateWithBook = appReducer(
      initialAppState,
      readNow({ book }),
    )

    const clearedState = appReducer(
      stateWithBook,
      clearReadingNow(),
    )

    expect(clearedState.readingNow.length).toBe(0)
  })
})
