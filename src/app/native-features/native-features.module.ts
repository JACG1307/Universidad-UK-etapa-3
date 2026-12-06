import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import { NativeScriptCommonModule } from '@nativescript/angular'

import { NativeFeaturesRoutingModule } from './native-features-routing.module'
import { NativeFeaturesComponent } from './native-features.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeFeaturesRoutingModule,
    NativeFeaturesComponent
  ],
  schemas: [
    NO_ERRORS_SCHEMA,
  ],
})
export class NativeFeaturesModule {}



