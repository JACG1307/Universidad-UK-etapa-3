import { createReducer, on, createFeatureSelector, createSelector } from '@ngrx/store';
import { AppItem } from '../services/api.service';
import { toggleFavorite, readNowItem, removeReadingNow } from './app.actions';

export interface AppState {
  favorites: AppItem[];
  readingNow: AppItem[];
}

export const initialAppState: AppState = {
  favorites: [],
  readingNow: [],
};

export const appReducer = createReducer(
  initialAppState,

  on(toggleFavorite, (state, { item }) => {
    const exists = state.favorites.some((fav) => fav.id === item.id);
    const updatedFavorites = exists
      ? state.favorites.filter((fav) => fav.id !== item.id)
      : [...state.favorites, item];

    return {
      ...state,
      favorites: updatedFavorites,
    };
  }),

  on(readNowItem, (state, { item }) => {
    const withoutDuplicate = state.readingNow.filter((entry) => entry.id !== item.id);
    return {
      ...state,
      readingNow: [item, ...withoutDuplicate],
    };
  }),

  on(removeReadingNow, (state, { itemId }) => ({
    ...state,
    readingNow: state.readingNow.filter((entry) => entry.id !== itemId),
  }))
);

export const selectAppFeature = createFeatureSelector<AppState>('appState');

export const selectFavorites = createSelector(
  selectAppFeature,
  (state) => state.favorites
);

export const selectReadingNow = createSelector(
  selectAppFeature,
  (state) => state.readingNow
);
