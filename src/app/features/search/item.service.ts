import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface SearchItem {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ItemService {
  private readonly categories = ['General', 'Estudio', 'Proyecto', 'Urgente'];
  private nextId = 5;

  private readonly initialItems: SearchItem[] = [
    {
      id: 1,
      title: 'Arquitectura Modular Angular',
      subtitle: 'Feature modules, lazy loading y subrutas',
      category: 'Estudio',
      completed: true,
    },
    {
      id: 2,
      title: 'ListView con FlexboxLayout',
      subtitle: 'Plantillas anidadas y *ngFor reactivo',
      category: 'Proyecto',
      completed: false,
    },
    {
      id: 3,
      title: 'Gestos y Animaciones NativeScript',
      subtitle: 'DoubleTap, LongPress y Animation API',
      category: 'General',
      completed: false,
    },
    {
      id: 4,
      title: 'Splash Screen en Android',
      subtitle: 'Recursos drawable, styles.xml y AndroidManifest.xml',
      category: 'Urgente',
      completed: false,
    },
  ];

  private readonly itemsSubject = new BehaviorSubject<SearchItem[]>(this.initialItems);
  public readonly items$: Observable<SearchItem[]> = this.itemsSubject.asObservable();

  public getCategories(): string[] {
    return [...this.categories];
  }

  public getItemById(id: number): SearchItem | undefined {
    return this.itemsSubject.getValue().find((item) => item.id === id);
  }

  public updateCategory(id: number, category: string): SearchItem | undefined {
    let updatedItem: SearchItem | undefined;
    const nextList = this.itemsSubject.getValue().map((item) => {
      if (item.id === id) {
        updatedItem = { ...item, category };
        return updatedItem;
      }
      return item;
    });
    this.itemsSubject.next(nextList);
    return updatedItem;
  }

  public toggleCompleted(id: number): SearchItem | undefined {
    let updatedItem: SearchItem | undefined;
    const nextList = this.itemsSubject.getValue().map((item) => {
      if (item.id === id) {
        updatedItem = { ...item, completed: !item.completed };
        return updatedItem;
      }
      return item;
    });
    this.itemsSubject.next(nextList);
    return updatedItem;
  }

  public addRandomItem(): SearchItem {
    const id = this.nextId++;
    const category = this.categories[id % this.categories.length];
    const newItem: SearchItem = {
      id,
      title: `Elemento sincronizado #${id}`,
      subtitle: 'Agregado mediante Pull to Refresh',
      category,
      completed: false,
    };
    this.itemsSubject.next([newItem, ...this.itemsSubject.getValue()]);
    return newItem;
  }
}
