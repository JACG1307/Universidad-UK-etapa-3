import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Component, OnInit } from '@angular/core'
import {
  Book,
  BookApiService,
} from '../services/book-api.service'
import { FavoritesService } from '../services/favorites.service'

@Component({
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'Library',
  templateUrl: './library.component.html',
})
export class LibraryComponent implements OnInit {
  searchText = ''
  books: Book[] = []
  loading = false

  constructor(
    private bookApiService: BookApiService,
    private favoritesService: FavoritesService,
  ) {}

  ngOnInit(): void {
    this.searchBooks()
  }

  searchBooks(): void {
    this.loading = true

    this.bookApiService
      .searchBooks(this.searchText)
      .subscribe({
        next: (books) => {
          this.books = books
          this.loading = false
        },
        error: (error) => {
          console.error('Error al consultar API:', error)
          this.books = []
          this.loading = false
        },
      })
  }

  toggleFavorite(book: Book): void {
    this.favoritesService.toggleFavorite(book)
  }

  isFavorite(book: Book): boolean {
    return this.favoritesService.isFavorite(book)
  }
}

