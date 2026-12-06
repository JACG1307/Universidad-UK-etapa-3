import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  registerElement,
} from '@nativescript/angular'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'

import { ProductsRoutingModule } from './products-routing.module'
import { ProductsComponent } from './products.component'
import { ProductDetailComponent } from './product-detail.component'
import { MinSearchLengthDirective } from '../directives/min-search-length.directive'

registerElement('PullToRefresh', () => PullToRefresh)

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    ProductsRoutingModule,
    ProductsComponent,
    ProductDetailComponent,
    MinSearchLengthDirective
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ProductsModule {}



