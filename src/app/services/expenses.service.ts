import { Injectable } from '@angular/core'

export interface Expense {
  id: number
  description: string
  amount: number
  date: Date
}

@Injectable({
  providedIn: 'root',
})
export class ExpensesService {
  private expenses: Expense[] = []

  getExpenses(): Expense[] {
    return this.expenses
  }

  addExpense(description: string, amount: number): void {
    const newExpense: Expense = {
      id: Date.now(),
      description: description,
      amount: amount,
      date: new Date(),
    }

    this.expenses.push(newExpense)
  }
}