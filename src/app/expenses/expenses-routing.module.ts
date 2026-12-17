
import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

import { ExpensesListComponent } from './expenses-list/expenses-list.component'
import { ExpenseFormComponent } from './expense-form/expense-form.component'

const routes: Routes = [
  { path: '', component: ExpensesListComponent },
  { path: 'new', component: ExpenseFormComponent },
]

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class ExpensesRoutingModule {}