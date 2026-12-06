import { Component, OnInit, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterExtensions } from '@nativescript/angular';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppItem } from '../../services/api.service';
import { StorageService } from '../../services/storage.service';
import { selectReadingNow } from '../../store/app.reducer';
import { removeReadingNow } from '../../store/app.actions';

@Component({
  selector: 'ns-home',
  standalone: true,
  imports: [CommonModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit {
  public username = 'Invitado';
  public readingNow$: Observable<AppItem[]>;

  constructor(
    private store: Store,
    private storageService: StorageService,
    private routerExtensions: RouterExtensions
  ) {
    this.readingNow$ = this.store.select(selectReadingNow);
  }

  ngOnInit(): void {
    this.refreshUsername();
  }

  public refreshUsername(): void {
    this.username = this.storageService.getUsername();
  }

  public goToSearch(): void {
    this.routerExtensions.navigate(['/search']);
  }

  public goToFavorites(): void {
    this.routerExtensions.navigate(['/favorites']);
  }

  public goToSettings(): void {
    this.routerExtensions.navigate(['/settings']);
  }

  public onRemoveReadingNow(itemId: number): void {
    this.store.dispatch(removeReadingNow({ itemId }));
  }
}
