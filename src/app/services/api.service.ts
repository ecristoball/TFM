import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root' // ✅ Esto lo hace disponible en toda la app
})
export class ApiService {
  private readonly apiUrl = 'https://api.ejemplo.com';

  constructor(private http: HttpClient) {}

  getDatos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/datos`);
  }

  postDatos(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/datos`, data);
  }

  // Agrega más métodos según tu necesidad
}
