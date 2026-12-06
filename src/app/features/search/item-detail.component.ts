import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NativeScriptCommonModule, RouterExtensions } from '@nativescript/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'ns-item-detail',
  standalone: true,
  imports: [CommonModule, NativeScriptCommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './item-detail.component.html',
})
export class ItemDetailComponent implements OnInit {
  public item: any = null;

  constructor(private route: ActivatedRoute, private routerExtensions: RouterExtensions) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.item = {
        id,
        title: `Detalle #${id}`,
        subtitle: 'Información del elemento',
        category: 'General',
        completed: false,
      };
    }
  }

  public goBack(): void {
    this.routerExtensions.back();
  }
}
