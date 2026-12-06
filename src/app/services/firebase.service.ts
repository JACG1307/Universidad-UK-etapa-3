import { Dialogs } from '@nativescript/core';
import { firebase } from '@nativescript/firebase-core'
import '@nativescript/firebase-messaging'
import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  private initialized = false

  async initialize(): Promise<void> {
    if (this.initialized) {
      return
    }

    await firebase().initializeApp()

    firebase().messaging().showNotificationsWhenInForeground = true

    firebase()
      .messaging()
      .onMessage((message) => {
        const title =
          message?.notification?.title ||
          'Notificación Firebase'

        const body =
          message?.notification?.body ||
          'Nueva notificación recibida'

        Dialogs.alert({ title: "Firebase", message: `${title}: ${body}`, okButtonText: "Aceptar" })
      })

    this.initialized = true
  }

  async getToken(): Promise<string> {
    if (!this.initialized) {
      await this.initialize()
    }

    return firebase().messaging().getToken()
  }
}

