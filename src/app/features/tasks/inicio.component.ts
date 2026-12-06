import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { isAndroid } from '@nativescript/core';

@Component({
  selector: 'ns-inicio',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './inicio.component.html',
})
export class InicioComponent implements OnInit {
  public title = 'Inicio de Tareas';
  public platformStatus = isAndroid ? 'Ejecutándose en Android' : 'Ejecutándose en otra plataforma';
  public androidOnlyVar = isAndroid ? 'Modo Android activo' : '';
  public totalTasks = 0;

  ngOnInit(): void {
    this.totalTasks = 0;
  }
}
