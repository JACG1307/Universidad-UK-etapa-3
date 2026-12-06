import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { FirebaseRoutingModule } from './firebase-routing.module'
import { FirebaseComponent } from './firebase.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    FirebaseRoutingModule,
    FirebaseComponent
  ],
  schemas: [
    NO_ERRORS_SCHEMA,
  ],
})
export class FirebaseModule {}



