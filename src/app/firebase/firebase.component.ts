import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Component, OnInit } from '@angular/core'
import { FirebaseService } from '../services/firebase.service'

@Component({
  schemas: [NO_ERRORS_SCHEMA],
  selector: 'Firebase',
  templateUrl: './firebase.component.html',
  styleUrls: ['./firebase.component.css'],
})
export class FirebaseComponent implements OnInit {
  token = ''
  status = 'Inicializando Firebase...'
  errorMessage = ''

  constructor(
    private firebaseService: FirebaseService,
  ) {}

  async ngOnInit(): Promise<void> {
    await this.loadFirebase()
  }

  async loadFirebase(): Promise<void> {
    this.status = 'Conectando con Firebase...'
    this.errorMessage = ''

    try {
      await this.firebaseService.initialize()

      this.token = await this.firebaseService.getToken()
      this.status = 'Firebase Messaging está listo.'
    } catch (error) {
      this.status = 'No fue posible obtener el token.'
      this.errorMessage = String(error)
    }
  }

  async refreshToken(): Promise<void> {
    await this.loadFirebase()
  }
}

