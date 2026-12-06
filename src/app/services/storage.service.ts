import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private readonly usernameKey = 'app_username';
  private fallbackUsername = 'Invitado';

  public getUsername(): string {
    try {
      if (ApplicationSettings.hasKey(this.usernameKey)) {
        const saved = ApplicationSettings.getString(this.usernameKey);
        return saved && saved.trim().length > 0 ? saved : 'Invitado';
      }
      return this.fallbackUsername;
    } catch (_err) {
      return this.fallbackUsername;
    }
  }

  public setUsername(name: string): void {
    const cleanName = (name || '').trim() || 'Invitado';
    this.fallbackUsername = cleanName;
    try {
      ApplicationSettings.setString(this.usernameKey, cleanName);
    } catch (_err) {}
  }
}
