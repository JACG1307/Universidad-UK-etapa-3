import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { SearchRoutingModule } from './search-routing.module';
import { SearchComponent } from './search.component';
import { ItemDetailComponent } from './item-detail.component';
import { MinQueryLengthDirective } from './min-query-length.directive';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    SearchRoutingModule,
    SearchComponent,
    ItemDetailComponent,
    MinQueryLengthDirective,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class SearchModule {}
