import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { TransactionService } from '../../services/transaction.service';

@Component({
    selector: 'app-transaction-list',
    standalone: true,
    imports: [CommonModule, DatePipe, CurrencyPipe],
    template: `
    <div class="card list-container">
      <h2>Recent Transactions</h2>
      
      <div class="transactions">
        <div *ngFor="let t of transactions()" class="transaction-item">
          <div class="info">
            <span class="category-badge" [class]="t.type">{{ t.category[0] }}</span>
            <div>
              <p class="description">{{ t.description }}</p>
              <p class="date">{{ t.date | date }}</p>
            </div>
          </div>
          
          <div class="amount-actions">
            <p class="amount" [class.positive]="t.type === 'income'" [class.negative]="t.type === 'expense'">
              {{ t.type === 'income' ? '+' : '-' }} {{ t.amount | currency }}
            </p>
            <button (click)="delete(t.id)" class="delete-btn">×</button>
          </div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
    
    h2 {
      margin-top: 0;
      font-size: 1.25rem;
      margin-bottom: 1.5rem;
    }
    
    .transaction-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 0;
      border-bottom: 1px solid #e5e7eb;
    }
    
    .info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    
    .category-badge {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      color: white;
    }
    
    .income { background: #10b981; }
    .expense { background: #ef4444; }
    
    .description {
      margin: 0;
      font-weight: 500;
    }
    
    .date {
      margin: 0;
      font-size: 0.875rem;
      color: #6b7280;
    }
    
    .amount {
      font-weight: 600;
      font-size: 1.125rem;
    }
    
    .positive { color: #10b981; }
    .negative { color: #ef4444; }
    
    .delete-btn {
      background: none;
      border: none;
      color: #9ca3af;
      font-size: 1.5rem;
      cursor: pointer;
      margin-left: 1rem;
    }
    
    .delete-btn:hover {
      color: #ef4444;
    }
  `]
})
export class TransactionListComponent {
    private transactionService = inject(TransactionService);
    transactions = this.transactionService.transactions;

    delete(id: string) {
        this.transactionService.deleteTransaction(id);
    }
}
