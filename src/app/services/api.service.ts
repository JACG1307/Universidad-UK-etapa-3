import { Injectable } from '@angular/core';
import { Observable, from, timeout } from 'rxjs';
import { APP_CONFIG } from '../config/app.config';

export interface AppItem {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private readonly baseUrl = APP_CONFIG.ngrokUrl.replace(/\/+$/, '');

  // Consulta GET /items?q=... usando fetch nativo compatible con NativeScript Android
  public searchItems(query: string = ''): Observable<AppItem[]> {
    const cleanQuery = (query || '').trim();
    const url = cleanQuery
      ? `${this.baseUrl}/items?q=${encodeURIComponent(cleanQuery)}`
      : `${this.baseUrl}/items`;

    const requestPromise = fetch(url, {
      method: 'GET',
      headers: {
        'ngrok-skip-browser-warning': 'true',
        Accept: 'application/json',
      },
    }).then(async (response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return (await response.json()) as AppItem[];
    });

    return from(requestPromise).pipe(timeout(10000));
  }
}
