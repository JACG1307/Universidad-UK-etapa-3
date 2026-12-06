import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
} from '@nativescript/angular'

import { LibraryRoutingModule } from './library-routing.module'
import { LibraryComponent } from './library.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    LibraryRoutingModule,
    LibraryComponent
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class LibraryModule {}



