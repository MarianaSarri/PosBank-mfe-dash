import { createFeatureSelector, createSelector } from '@ngrx/store';
import { initialTransactionsState, TransactionsState } from './transactions.reducer';

export const selectTransactionsState = createFeatureSelector<TransactionsState>('transactions');

export const selectTransactions = createSelector(
  selectTransactionsState,
  (state) => (state ?? initialTransactionsState).transactions
);

export const selectTransactionsLoading = createSelector(
  selectTransactionsState,
  (state) => (state ?? initialTransactionsState).loading
);

export const selectTransactionsError = createSelector(
  selectTransactionsState,
  (state) => (state ?? initialTransactionsState).error
);
