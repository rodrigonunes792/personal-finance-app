import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';

@Component({
    selector: 'app-transaction-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="card form-container">
      <h2>Add Transaction</h2>
      
      <form (ngSubmit)="onSubmit()" #form="ngForm">
        <div class="form-group">
          <label>Description</label>
          <input type="text" [(ngModel)]="model.description" name="description" required>
        </div>
        
        <div class="form-group">
          <label>Amount</label>
          <input type="number" [(ngModel)]="model.amount" name="amount" required min="0.01">
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label>Type</label>
            <select [(ngModel)]="model.type" name="type" required>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          
          <div class="form-group">
            <label>Category</label>
            <select [(ngModel)]="model.category" name="category" required>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Utilities">Utilities</option>
              <option value="Salary">Salary</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        
        <button type="submit" [disabled]="!form.valid" class="btn-primary">Add Transaction</button>
      </form>
    </div>
  `,
    styles: [`
    .card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }
    
    h2 { margin-top: 0; }
    
    .form-group {
      margin-bottom: 1rem;
    }
    
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: #374151;
    }
    
    input, select {
      width: 100%;
      padding: 0.5rem;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      font-size: 1rem;
    }
    
    .btn-primary {
      width: 100%;
      background: #3b82f6;
      color: white;
      border: none;
      padding: 0.75rem;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
    }
    
    .btn-primary:disabled {
      background: #9ca3af;
      cursor: not-allowed;
    }
  `]
})
export class TransactionFormComponent {
    private transactionService = inject(TransactionService);

    model = {
        description: '',
        amount: null,
        type: 'expense',
        category: 'Food'
    };

    onSubmit() {
        if (this.model.description && this.model.amount) {
            this.transactionService.addTransaction({
                description: this.model.description,
                amount: this.model.amount,
                type: this.model.type as 'income' | 'expense',
                category: this.model.category,
                date: new Date()
            });

            this.model = {
                description: '',
                amount: null,
                type: 'expense',
                category: 'Food'
            };
        }
    }
}
