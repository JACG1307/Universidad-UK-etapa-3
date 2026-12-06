import { Component, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Dialogs } from '@nativescript/core';
import { AppItem } from '../../services/api.service';
import { readNowItem, toggleFavorite } from '../../store/app.actions';
import { selectFavorites } from '../../store/app.reducer';

@Component({
  selector: 'ns-favorites',
  standalone: true,
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './favorites.component.html',
})
export class FavoritesComponent {
  public favorites$: Observable<AppItem[]>;

  constructor(private store: Store) {
    this.favorites$ = this.store.select(selectFavorites);
  }

  public onReadNow(item: AppItem): void {
    this.store.dispatch(readNowItem({ item }));
    Dialogs.alert({
      title: 'Leer ahora',
      message: `"${item.title}" se añadió a tu lista de lectura en la pantalla principal.`,
      okButtonText: 'Aceptar',
    });
  }

  public onRemoveFavorite(item: AppItem): void {
    this.store.dispatch(toggleFavorite({ item }));
  }
}
