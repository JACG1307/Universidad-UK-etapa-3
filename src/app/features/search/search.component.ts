import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule, NativeScriptFormsModule, RouterExtensions } from '@nativescript/angular';
import { isAndroid, Dialogs } from '@nativescript/core';
import { BehaviorSubject } from 'rxjs';

export interface SearchItem {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  completed: boolean;
}

@Component({
  selector: 'ns-search',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  public searchQuery = '';
  public isRefreshing = false;
  public statusMessage = '';
  public isAndroidPlatform = isAndroid;

  public items: SearchItem[] = [
    { id: 1, title: 'Elemento de ejemplo 1', subtitle: 'Descripción breve', category: 'General', completed: false },
    { id: 2, title: 'Elemento de ejemplo 2', subtitle: 'Segunda entrada', category: 'Curso', completed: true },
  ];

  private _filteredItems$ = new BehaviorSubject<SearchItem[]>([]);
  public filteredItems$ = this._filteredItems$.asObservable();
  public filteredItems: SearchItem[] = [];

  constructor(private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    this.updateList([...this.items]);
  }

  private updateList(list: SearchItem[]): void {
    this.filteredItems = list;
    this._filteredItems$.next(list);
  }

  public onSearch(): void {
    const q = this.searchQuery.trim().toLowerCase();
    const res = q
      ? this.items.filter((i) => i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
      : [...this.items];
    this.updateList(res);
  }

  public onSearchQueryChange(value: string): void {
    this.searchQuery = value ?? '';
    this.onSearch();
  }

  public clearSearch(): void {
    this.searchQuery = '';
    this.statusMessage = '';
    this.updateList([...this.items]);
  }

  public refreshList(_args?: any): void {
    this.isRefreshing = true;
    setTimeout(() => {
      this.updateList([...this.items]);
      this.isRefreshing = false;
      this.statusMessage = 'Lista actualizada';
    }, 500);
  }

  public onRefreshList(args?: any): void {
    this.refreshList(args);
  }

  public onItemLongPress(item: SearchItem, _args?: any): void {
    this.statusMessage = `Seleccionado: ${item.title}`;
  }

  public onItemDoubleTap(item: SearchItem, _args?: any): void {
    item.completed = !item.completed;
    this.statusMessage = `${item.title}: ${item.completed ? 'Completado' : 'Pendiente'}`;
    this.updateList([...this.filteredItems]);
  }

  public openCategoryDialog(item: SearchItem, _args?: any): void {
    Dialogs.action({
      title: 'Categoría',
      message: `Selecciona categoría para ${item.title}`,
      cancelButtonText: 'Cancelar',
      actions: ['General', 'Curso', 'Importante'],
    }).then((result) => {
      if (result && result !== 'Cancelar') {
        item.category = result;
        this.statusMessage = `Categoría: ${result}`;
        this.updateList([...this.filteredItems]);
      }
    });
  }

  public navigateToDetail(item: SearchItem): void {
    this.routerExtensions.navigate(['/search/detail', item.id]);
  }
}
