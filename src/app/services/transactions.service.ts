import { inject, Injectable } from '@angular/core';
import { map, Observable, of, tap } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../env/environment';
import { Transaction } from '../models/transaction.model';

const TRANSACTIONS_STORAGE_KEY = 'pos-bank-transactions';

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {

  private http = inject(HttpClient);

  private getFromStorage(): Transaction[] {
    const data = localStorage.getItem(TRANSACTIONS_STORAGE_KEY);

    if (!data) {
      return [];
    }

    try {
      return JSON.parse(data) as Transaction[];
    } catch {
      return [];
    }
  }

  private saveToStorage(transactions: Transaction[]): void {
    localStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(transactions));
  }

  getTransactions(): Observable<Transaction[]> {
    const cachedTransactions = this.getFromStorage();

    if (cachedTransactions.length > 0) {
      return of(cachedTransactions);
    }

    let params = new HttpParams()

    return this.http.get<Transaction[]>(environment.apiUrl + '/transactions', { params, observe: 'response' }).pipe(
      map(response => {
        const transactions = response.body || [];
        return transactions;
      }),
      tap((transactions) => this.saveToStorage(transactions))
    );
  }
}
