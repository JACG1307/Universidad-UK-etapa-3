import { createFeatureSelector, createSelector } from '@ngrx/store'
import { AppState } from './app.state'

export const selectAppState =
  createFeatureSelector<AppState>('app')

export const selectReadingNow = createSelector(
  selectAppState,
  (state) => state.readingNow,
)
