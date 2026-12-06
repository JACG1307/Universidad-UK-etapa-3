import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { InicioComponent } from './inicio.component';
import { ListaComponent } from './lista.component';
import { TasksRoutingModule } from './tasks-routing.module';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    TasksRoutingModule,
    InicioComponent,
    ListaComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class TasksModule {}
