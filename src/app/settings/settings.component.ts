import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'

import { UserSettingsService } from '../services/user-settings.service'

@Component({
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'Settings',
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  username = ''

  constructor(
    private userSettingsService: UserSettingsService,
  ) {}

  ngOnInit(): void {
    this.username = this.userSettingsService.getUsername()
  }

  saveUsername(): void {
    this.userSettingsService.saveUsername(this.username)
    this.username = this.userSettingsService.getUsername()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}

