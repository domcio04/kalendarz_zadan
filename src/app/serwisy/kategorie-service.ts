import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Kategoria } from '../modele/kategoria';

@Injectable({
  providedIn: 'root',
})
export class KategorieService {
  private url = 'http://localhost:3000/kategorie';

  constructor(private http: HttpClient) {}

  pobierzWszystkie(): Observable<Kategoria[]> {
    return this.http.get<Kategoria[]>(this.url);
  }
}
