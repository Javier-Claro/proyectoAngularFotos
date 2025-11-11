// shared/src/lib/jsonplaceholder.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
// 🎯 IMPORTANTE: Importación relativa si está al lado de foto.model.ts
import { Foto } from './foto.model'; 

@Injectable({
  providedIn: 'root' 
})
export class JsonplaceholderService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/photos';

  constructor(private http: HttpClient) { }

  getFotos(limit: number = 100, start: number = 0): Observable<Foto[]> {
    return this.http.get<Foto[]>(`${this.apiUrl}?_start=${start}&_limit=${limit}`);
  }

  getFotoById(id: number): Observable<Foto> {
    return this.http.get<Foto>(`${this.apiUrl}/${id}`);
  }
}