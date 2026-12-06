import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { LibraryComponent } from './library.component'

const routes: Routes = [
  {
    path: '',
    component: LibraryComponent,
  },
]

@NgModule({
  imports: [
    NativeScriptRouterModule.forChild(routes),
  ],
  exports: [
    NativeScriptRouterModule,
  ],
})
export class LibraryRoutingModule {}
