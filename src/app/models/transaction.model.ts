export type Category = {
  id: number;
  name: string;
  type: TransactionType;
};

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  ANY = 'all',
}

export interface Transaction {
  id?: number;
  description: string;
  category: number;
  value: number;
  type: TransactionType;
  date: string;
}
