import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { CardComponent } from './card/card.component';
import { TransactionsTableComponent } from './transactions-table/transactions-table.component';

@NgModule({
  declarations: [CardComponent, TransactionsTableComponent],
  imports: [CommonModule, FormsModule, RouterModule],
  exports: [CardComponent, TransactionsTableComponent],
})
export class ComponentsModule {}
