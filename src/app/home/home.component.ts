import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Component, OnInit } from '@angular/core'
import { Store } from '@ngrx/store'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { Observable } from 'rxjs'

import { Book } from '../services/book-api.service'
import { AppState } from '../store/app.state'
import { selectReadingNow } from '../store/app.selectors'

@Component({
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'Home',
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  readingNow$: Observable<Book[]>

  constructor(
    private store: Store<AppState>,
  ) {
    this.readingNow$ = this.store.select(selectReadingNow)
  }

  ngOnInit(): void {
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}

