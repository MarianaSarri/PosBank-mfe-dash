import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, timeout } from 'rxjs';
import { TransactionsService } from '../../services/transactions.service';
import { loadTransactions, loadTransactionsFailure, loadTransactionsSuccess } from './transactions.actions';

@Injectable()
export class TransactionsEffects {
  private readonly actions$ = inject(Actions);
  private readonly transactionsService = inject(TransactionsService);

  loadTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadTransactions),
      mergeMap(() =>
        this.transactionsService.getTransactions().pipe(
          timeout(10000),
          map((transactions) => loadTransactionsSuccess({ transactions })),
          catchError((error) => {
            const message = error instanceof Error && error.message ? error.message : 'Erro ao carregar transações';
            return of(loadTransactionsFailure({ error: message }));
          })
        )
      )
    )
  );
}
