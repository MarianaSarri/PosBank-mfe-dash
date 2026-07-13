import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { transactionsReducer, TransactionsEffects } from '../state/transactions';

export const routes: Routes = [{
  path: '',
  component: DashboardComponent,
  providers: [
    provideState({ name: 'transactions', reducer: transactionsReducer }),
    provideEffects([TransactionsEffects]),
  ],
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule { }
