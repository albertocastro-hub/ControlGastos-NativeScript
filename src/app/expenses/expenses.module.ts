import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core'
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
} from '@nativescript/angular'

import { ExpensesRoutingModule } from './expenses-routing.module'
import { ExpensesListComponent } from './expenses-list/expenses-list.component'
import { ExpenseFormComponent } from './expense-form/expense-form.component'

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule,
    ExpensesRoutingModule,
  ],
  declarations: [
    ExpensesListComponent,
    ExpenseFormComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class ExpensesModule {}