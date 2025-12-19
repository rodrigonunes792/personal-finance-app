import { Component, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { TransactionService } from '../services/transaction.service';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, CurrencyPipe],
    template: `
    <div class="dashboard grid">
      <div class="card balance-card">
        <h3>Total Balance</h3>
        <p class="amount" [class.positive]="balance() >= 0" [class.negative]="balance() < 0">
          {{ balance() | currency }}
        </p>
      </div>
      
      <div class="card income-card">
        <h3>Income</h3>
        <p class="amount positive">{{ income() | currency }}</p>
      </div>
      
      <div class="card expense-card">
        <h3>Expense</h3>
        <p class="amount negative">{{ expense() | currency }}</p>
      </div>
    </div>
  `,
    styles: [`
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    
    .card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
    
    h3 {
      color: #6b7280;
      margin: 0 0 0.5rem 0;
      font-size: 1rem;
    }
    
    .amount {
      font-size: 2rem;
      font-weight: 700;
      margin: 0;
    }
    
    .positive { color: #10b981; }
    .negative { color: #ef4444; }
  `]
})
export class DashboardComponent {
    private transactionService = inject(TransactionService);

    balance = this.transactionService.balance;
    income = this.transactionService.totalIncome;
    expense = this.transactionService.totalExpense;
}
