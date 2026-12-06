import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { NativeFeaturesComponent } from './native-features.component'

const routes: Routes = [
  {
    path: '',
    component: NativeFeaturesComponent,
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
export class NativeFeaturesRoutingModule {}
