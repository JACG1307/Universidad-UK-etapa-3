import { Injectable } from '@angular/core'
import {
  HttpClient,
  HttpParams,
} from '@angular/common/http'
import { Observable } from 'rxjs'
import { API_CONFIG } from '../config/api.config'
import type { Book } from '../models/book.model'

export type { Book } from '../models/book.model'

@Injectable({
  providedIn: 'root',
})
export class BookApiService {
  private apiUrl =
    API_CONFIG.ngrokUrl || API_CONFIG.localUrl

  constructor(private http: HttpClient) {}

  searchBooks(search: string = ''): Observable<Book[]> {
    const params = new HttpParams().set(
      'search',
      search,
    )

    return this.http.get<Book[]>(
      `${this.apiUrl}/api/books`,
      { params },
    )
  }
}
