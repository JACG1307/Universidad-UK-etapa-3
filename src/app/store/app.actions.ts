import { createAction, props } from '@ngrx/store';
import { AppItem } from '../services/api.service';

export const toggleFavorite = createAction(
  '[Items] Toggle Favorite',
  props<{ item: AppItem }>()
);

export const readNowItem = createAction(
  '[Favorites] Read Now Item',
  props<{ item: AppItem }>()
);

export const removeReadingNow = createAction(
  '[Home] Remove Reading Now',
  props<{ itemId: number }>()
);
