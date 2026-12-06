import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { BehaviorSubject } from 'rxjs';

export interface TaskItem {
  id: number;
  title: string;
  completed: boolean;
}

@Component({
  selector: 'ns-lista',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './lista.component.html',
})
export class ListaComponent implements OnInit {
  public newTaskTitle = '';
  private _tasks$ = new BehaviorSubject<TaskItem[]>([
    { id: 1, title: 'Revisar configuración del proyecto', completed: false },
    { id: 2, title: 'Probar navegación en Android', completed: false },
  ]);
  public tasks$ = this._tasks$.asObservable();

  ngOnInit(): void {}

  public addTask(): void {
    const title = this.newTaskTitle.trim();
    const current = this._tasks$.getValue();
    const nextId = current.length ? Math.max(...current.map((t) => t.id)) + 1 : 1;
    this._tasks$.next([
      ...current,
      { id: nextId, title: title || `Nueva tarea ${nextId}`, completed: false },
    ]);
    this.newTaskTitle = '';
  }

  public toggleTask(id: number): void {
    const updated = this._tasks$.getValue().map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    this._tasks$.next(updated);
  }
}
