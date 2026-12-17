import { Component, OnInit } from '@angular/core'
import { ExpensesService, Expense } from '../../services/expenses.service'
import { RouterExtensions } from '@nativescript/angular'
import { isAndroid } from '@nativescript/core'

@Component({
  styleUrls: ['./expenses-list.component.scss'],
  standalone: false,
  selector: 'ns-expenses-list',
  templateUrl: './expenses-list.component.html',
})
export class ExpensesListComponent implements OnInit {
  expenses: Expense[] = []
  platformMessage: string = ''

  constructor(
    private expensesService: ExpensesService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.expenses = this.expensesService.getExpenses()

    if (isAndroid) {
        this.platformMessage = 'Aplicación ejecutándose en Android'
    }
  }

  goToNewExpense(): void {
    this.routerExtensions.navigate(['/expenses/new'])
  }
}