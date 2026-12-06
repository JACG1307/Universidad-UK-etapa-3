import { Injectable } from '@angular/core'
import {
  ApplicationSettings,
} from '@nativescript/core'

@Injectable({
  providedIn: 'root',
})
export class UserSettingsService {
  private readonly usernameKey = 'module3_username'

  getUsername(): string {
    return ApplicationSettings.getString(
      this.usernameKey,
      'Usuario',
    )
  }

  saveUsername(username: string): void {
    ApplicationSettings.setString(
      this.usernameKey,
      username.trim(),
    )
  }
}
