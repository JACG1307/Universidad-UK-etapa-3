import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { RouterExtensions } from '@nativescript/angular'

import { Task, TaskService } from '../services/task.service'

@Component({
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'TaskDetail',
  templateUrl: './task-detail.component.html',
})
export class TaskDetailComponent implements OnInit {
  task?: Task

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id'])

    this.task = this.taskService.getTask(id)
  }

  goBack(): void {
    this.routerExtensions.back()
  }
}

