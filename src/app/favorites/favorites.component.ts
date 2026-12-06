import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Component, OnInit } from '@angular/core'
import {
  Book,
} from '../services/book-api.service'
import { FavoritesService } from '../services/favorites.service'
import { Store } from '@ngrx/store'
import { readNow } from '../store/app.actions'
import { AppState } from '../store/app.state'

@Component({
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'Favorites',
  templateUrl: './favorites.component.html',
})
export class FavoritesComponent implements OnInit {
  favorites: Book[] = []

  constructor(
    private favoritesService: FavoritesService,
    private store: Store<AppState>,
  ) {}

  ngOnInit(): void {
    this.loadFavorites()
  }

  loadFavorites(): void {
    this.favorites = this.favoritesService.getFavorites()
  }

  removeFavorite(book: Book): void {
    this.favoritesService.toggleFavorite(book)
    this.loadFavorites()
  }

  readNow(book: Book): void {
    this.store.dispatch(readNow({ book }))
  }
}

