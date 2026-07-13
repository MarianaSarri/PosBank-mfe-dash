import { inject, Injectable } from '@angular/core';
import {Category } from '../models/transaction.model';
import { environment } from '../../env/environment.development';
import {  Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private http = inject(HttpClient);
  constructor() {}

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(environment.apiUrl + '/category')
  }
}
