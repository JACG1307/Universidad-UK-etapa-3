import { Injectable } from '@angular/core'
import { ApplicationSettings } from '@nativescript/core'
import { Book } from './book-api.service'

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly favoritesKey = 'module3_favorites'

  getFavorites(): Book[] {
    const saved = ApplicationSettings.getString(
      this.favoritesKey,
      '[]',
    )

    try {
      return JSON.parse(saved) as Book[]
    } catch {
      return []
    }
  }

  isFavorite(book: Book): boolean {
    return this.getFavorites().some(
      (item) => item.id === book.id,
    )
  }

  toggleFavorite(book: Book): boolean {
    const favorites = this.getFavorites()
    const index = favorites.findIndex(
      (item) => item.id === book.id,
    )

    if (index >= 0) {
      favorites.splice(index, 1)
      this.saveFavorites(favorites)
      return false
    }

    favorites.push(book)
    this.saveFavorites(favorites)
    return true
  }

  private saveFavorites(favorites: Book[]): void {
    ApplicationSettings.setString(
      this.favoritesKey,
      JSON.stringify(favorites),
    )
  }
}
