import { Component } from '@angular/core'
import { RouterExtensions } from '@nativescript/angular'
import { ExpensesService } from '../../services/expenses.service'

@Component({
  standalone: false,
  selector: 'ns-expense-form',
  templateUrl: './expense-form.component.html',
})
export class ExpenseFormComponent {
  description: string = ''
  amount: string = ''

  constructor(
    private expensesService: ExpensesService,
    private routerExtensions: RouterExtensions
  ) {}

  saveExpense(): void {
    const expenseAmount = Number(this.amount)

    if (this.description.trim() === '' || expenseAmount <= 0 || !Number.isFinite(expenseAmount)) {
      return
    }

    this.expensesService.addExpense(
      this.description.trim(),
      expenseAmount
    )

    this.routerExtensions.navigate(['/expenses'])
  }
}