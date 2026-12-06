import type { Book } from '../models/book.model'

export interface AppState {
  readingNow: Book[]
}

export const initialAppState: AppState = {
  readingNow: [],
}
