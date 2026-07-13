import { createReducer, on } from '@ngrx/store';
import { loadTransactions, loadTransactionsFailure, loadTransactionsSuccess } from './transactions.actions';
import { Transaction } from '../../models/transaction.model';

export interface TransactionsState {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
}


export const initialTransactionsState: TransactionsState = {
  transactions: [],
  loading: false,
  error: null,
};

export const transactionsReducer = createReducer(
  initialTransactionsState,
  on(loadTransactions, (state) => (state.loading ? state : { ...state, loading: true, error: null })),
  on(loadTransactionsSuccess, (state, { transactions }) => ({
    ...state,
    transactions,
    loading: false,
    error: null,
  })),
  on(loadTransactionsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
