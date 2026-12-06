import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dialogs } from '@nativescript/core';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'ns-settings',
  standalone: true,
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './settings.component.html',
})
export class SettingsComponent implements OnInit {
  public username = '';
  public savedMessage = '';

  constructor(private storageService: StorageService) {}

  ngOnInit(): void {
    this.username = this.storageService.getUsername();
  }

  public onUsernameChange(args: any): void {
    this.username = args && args.value !== undefined ? String(args.value) : '';
  }

  public saveUsername(): void {
    this.storageService.setUsername(this.username);
    this.username = this.storageService.getUsername();
    this.savedMessage = `Nombre guardado: ${this.username}`;

    Dialogs.alert({
      title: 'Ajustes guardados',
      message: `Tu nombre de usuario ahora es "${this.username}".`,
      okButtonText: 'Aceptar',
    });
  }
}
