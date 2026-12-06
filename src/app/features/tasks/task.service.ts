import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface TaskItem {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly initialTasks: TaskItem[] = [
    { id: 1, title: 'Configurar feature modular Tasks', completed: true },
    { id: 2, title: 'Renderizar lista con *ngFor', completed: false },
    { id: 3, title: 'Validar isAndroid y CSS por plataforma', completed: false },
  ];

  private readonly tasksSubject = new BehaviorSubject<TaskItem[]>(this.initialTasks);
  public readonly tasks$: Observable<TaskItem[]> = this.tasksSubject.asObservable();

  public getTasks(): TaskItem[] {
    return this.tasksSubject.getValue();
  }

  public addTask(title: string): void {
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      return;
    }
    const current = this.tasksSubject.getValue();
    const nextId = current.length ? Math.max(...current.map((item) => item.id)) + 1 : 1;
    this.tasksSubject.next([
      ...current,
      { id: nextId, title: cleanTitle, completed: false },
    ]);
  }

  public toggleTask(id: number): void {
    const updated = this.tasksSubject.getValue().map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.tasksSubject.next(updated);
  }
}
