import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Zadanie } from '../modele/zadanie';

@Injectable({
  providedIn: 'root',
})
export class ZadaniaService {
  private url = 'http://localhost:3000/zadania';

  constructor(private http: HttpClient) {}

  pobierzWszystkie(): Observable<Zadanie[]> {
    return this.http
      .get<Zadanie[]>(this.url)
      .pipe(map((zadania) => zadania.map((zadanie) => this.zamienDate(zadanie))));
  }

  pobierz(id: number): Observable<Zadanie> {
    return this.http
      .get<Zadanie>(`${this.url}/${id}`)
      .pipe(map((zadanie) => this.zamienDate(zadanie)));
  }

  dodaj(zadanie: Omit<Zadanie, 'id'>): Observable<Zadanie> {
    return this.http.post<Zadanie>(this.url, zadanie);
  }

  edytuj(zadanie: Zadanie): Observable<Zadanie> {
    return this.http.put<Zadanie>(`${this.url}/${zadanie.id}`, zadanie);
  }

  usun(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  
  private zamienDate(zadanie: Zadanie): Zadanie {
    return { ...zadanie, termin: new Date(zadanie.termin) };
  }
}
