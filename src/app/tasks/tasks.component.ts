import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Component, OnInit } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, isAndroid } from '@nativescript/core'

import { Task, TaskService } from '../services/task.service'

@Component({
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'Tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css'],
})
export class TasksComponent implements OnInit {
  tasks: Task[] = []

  platformMessage = 'Aplicación multiplataforma'

  constructor(
    private taskService: TaskService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    this.tasks = this.taskService.getTasks()

    // El valor solamente se asigna cuando la aplicación se ejecuta en Android.
    if (isAndroid) {
      this.platformMessage = 'Aplicación ejecutándose en Android'
    }
  }

  onDrawerButtonTap(): void {
    const sideDrawer = Application.getRootView() as RadSideDrawer
    sideDrawer.showDrawer()
  }

  onTaskTap(task: Task): void {
    this.routerExtensions.navigate(['/tasks/detail', task.id])
  }

  toggleTask(task: Task): void {
    this.taskService.toggleTask(task.id)
  }
}

