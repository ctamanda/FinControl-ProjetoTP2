import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { API_URL } from '../core/api';
import { Regiao } from '../models/regiao.model';
import { Observable } from 'rxjs';

@Injectable({providedIn: 'root'})
export class RegiaoService {
    private readonly apiUrl: string = `${API_URL}/regioes`;

    constructor(private http: HttpClient) {}

    findAll(): Observable<Regiao[]> {
        return this.http.get<Regiao[]>(this.apiUrl);
    }

    findById(id: number): Observable<Regiao> {
        const url = `${this.apiUrl}/${id}`;
        return this.http.get<Regiao>(url);
    }

}
