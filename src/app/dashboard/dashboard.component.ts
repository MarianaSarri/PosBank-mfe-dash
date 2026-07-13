import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subject } from 'rxjs';
import { distinctUntilChanged, takeUntil, tap } from 'rxjs/operators';
import { loadTransactions } from '../state/transactions/transactions.actions';
import { selectTransactions, selectTransactionsError, selectTransactionsLoading } from '../state/transactions/transactions.selectors';
import { ComponentsModule } from '@pos-bank/lib-bank';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { Category, Transaction } from '../models/transaction.model';
import { CategoriesService } from '../services/categories.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, ComponentsModule, NgApexchartsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit, OnDestroy {
  private store = inject(Store);
  private currencyFormatter = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  private categoriesService = inject(CategoriesService);
  private destroy$ = new Subject<void>();

  cardData: any[] = [];
  categories: Category[] = [];
  transactions: Transaction[] = [];
  hasError = false;
  chartOptions: any = {
    series: [{ name: 'Despesas', data: [] }],
    chart: {
      type: 'bar' as const,
      height: 350,
    },
    xaxis: {
      categories: [],
    },
    title: {
      text: 'Despesas por mês',
    },
  };

  readonly isLoading$ = this.store.select(selectTransactionsLoading).pipe(distinctUntilChanged());

  ngOnInit() {
    this.categoriesService.getCategories()
      .pipe(
        tap((categories) => this.categories = categories),
        tap(() => this.setupTransactionListeners()),
        takeUntil(this.destroy$)
      )
      .subscribe();
  }

  private setupTransactionListeners() {
    this.store.select(selectTransactionsError)
      .pipe(distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((error) => {
        this.hasError = !!error;
      });

    this.store.select(selectTransactions)
      .pipe(distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((transactions) => {
        this.cardData = this.buildCardData(transactions);
        this.chartOptions = this.buildChartData(transactions);
        this.transactions = transactions.slice(0, 3);
      });

    this.store.dispatch(loadTransactions());
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private buildCardData(transactions: Transaction[]) {
    const totalCredit = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.value, 0);

    const totalDebt = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.value), 0);

    const balance = totalCredit - totalDebt;

    return [
      {
        title: 'Saldo Atual',
        amount: this.currencyFormatter.format(balance),
        valueColor: 'var(--text-strong)',
      },
      {
        title: 'Débito',
        amount: this.currencyFormatter.format(totalDebt),
        valueColor: 'var(--color-debt)',
      },
      {
        title: 'Crédito',
        amount: this.currencyFormatter.format(totalCredit),
        valueColor: 'var(--color-credit)',
      },
    ];
  }

  private buildChartData(transactions: Transaction[]) {
    const monthlyExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, transaction) => {
        const date = new Date(transaction.date);
        if (Number.isNaN(date.getTime())) {
          return acc;
        }

        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const monthLabel = date.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' });

        if (!acc[monthKey]) {
          acc[monthKey] = {
            label: monthLabel,
            total: 0,
          };
        }

        acc[monthKey].total += Math.abs(transaction.value);
        return acc;
      }, {} as Record<string, { label: string; total: number }>);

    const sortedEntries = Object.entries(monthlyExpenses).sort(([leftKey], [rightKey]) => leftKey.localeCompare(rightKey));

    const categories = sortedEntries.map(([, item]) => item.label);
    const seriesData = sortedEntries.map(([, item]) => item.total);

    return {
      series: [{ name: 'Despesas', data: seriesData }],
      chart: {
        type: 'bar' as const,
        height: 350,
      },
      xaxis: {
        categories,
      },
      title: {
        text: 'Despesas por mês',
      },
    };
  }

  retry() {
    this.store.dispatch(loadTransactions());
  }

}