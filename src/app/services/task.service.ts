import { Injectable } from '@angular/core'

export interface Task {
  id: number
  title: string
  description: string
  completed: boolean
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Preparar proyecto',
      description: 'Crear la estructura inicial de la aplicación NativeScript.',
      completed: true,
    },
    {
      id: 2,
      title: 'Revisar navegación',
      description: 'Comprobar la navegación mediante el Side Drawer.',
      completed: false,
    },
    {
      id: 3,
      title: 'Probar aplicación',
      description: 'Ejecutar y verificar la aplicación en Android.',
      completed: false,
    },
    {
      id: 4,
      title: 'Entregar proyecto',
      description: 'Subir el código a GitHub y entregar la URL.',
      completed: false,
    },
  ]

  getTasks(): Task[] {
    return this.tasks
  }

  getTask(id: number): Task | undefined {
    return this.tasks.find((task) => task.id === id)
  }

  toggleTask(id: number): void {
    const task = this.getTask(id)

    if (task) {
      task.completed = !task.completed
    }
  }
}
