import { Component, OnInit, NgZone, ChangeDetectorRef, ViewChild, ElementRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ListView } from '@nativescript/core';
import { ApiService, AppItem } from '../../services/api.service';
import { toggleFavorite } from '../../store/app.actions';
import { selectFavorites } from '../../store/app.reducer';

@Component({
  selector: 'ns-search',
  standalone: true,
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  @ViewChild('resultsList') public resultsListRef?: ElementRef<ListView>;

  public searchText = '';
  public items: AppItem[] = [];
  public isLoading = false;
  public errorMessage = '';
  public favorites$: Observable<AppItem[]>;

  constructor(
    private apiService: ApiService,
    private store: Store,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {
    this.favorites$ = this.store.select(selectFavorites);
  }

  ngOnInit(): void {
    this.onSearch();
  }

  public onTextChange(args: any): void {
    this.searchText = args && args.value !== undefined ? String(args.value) : '';
  }

  public onSearch(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    this.apiService.searchItems(this.searchText).subscribe({
      next: (data) => {
        this.ngZone.run(() => {
          this.items = Array.isArray(data) ? [...data] : [];
          this.isLoading = false;
          this.cdr.detectChanges();
          this.resultsListRef?.nativeElement?.refresh();
        });
      },
      error: (err) => {
        this.ngZone.run(() => {
          const detail = err && err.message ? ` (${err.message})` : '';
          this.errorMessage = `Error al consultar la API${detail}. Revisa Express, Ngrok y la conexión del emulador.`;
          this.isLoading = false;
          this.cdr.detectChanges();
        });
      },
    });
  }

  public onToggleFavorite(item: AppItem): void {
    this.store.dispatch(toggleFavorite({ item }));
    this.cdr.detectChanges();
    this.resultsListRef?.nativeElement?.refresh();
  }

  public isFavorite(itemId: number, favorites: AppItem[] | null): boolean {
    if (!favorites) {
      return false;
    }
    return favorites.some((f) => f.id === itemId);
  }
}
